'use server';
import { randomBytes } from 'node:crypto';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sb, wajibAdmin, wajibMasuk } from './sb';
import { emailAktif, kirimEmail } from '../lib/email';

const teks = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export async function masuk(f: FormData) {
  const s = await sb();
  const { data, error } = await s.auth.signInWithPassword({ email: teks(f, 'email').toLowerCase(), password: teks(f, 'password') });
  if (error || !data.user) redirect('/masuk?salah=1');
  const { data: p } = await s.from('profiles').select('role').eq('id', data.user.id).single();
  redirect(p?.role === 'admin' ? '/admin' : '/akun');
}

export async function keluar() {
  await (await sb()).auth.signOut();
  redirect('/masuk');
}

export async function gantiPassword(f: FormData) {
  const { s } = await wajibMasuk();
  const pw = teks(f, 'password');
  if (pw.length < 8) redirect('/akun/password?pw=pendek');
  const { error } = await s.auth.updateUser({ password: pw });
  redirect(error ? '/akun/password?pw=gagal' : '/akun/password?pw=ok');
}

// ---------- Admin (semua tulis lewat RLS dengan sesi admin) ----------

export async function tambahPesanan(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('orders').insert({
    nama: teks(f, 'nama'), wa: teks(f, 'wa') || null, email: teks(f, 'email').toLowerCase(),
    produk: teks(f, 'produk') || 'Fakta Studio V2', harga: Number(teks(f, 'harga')) || 0,
    status: 'menunggu', catatan: teks(f, 'catatan') || null,
  });
  if (error) throw new Error('Gagal simpan pesanan: ' + error.message);
  revalidatePath('/admin');
  redirect('/admin?tab=pesanan'); // tutup panel Tambah pesanan
}

export async function simpanPesanan(f: FormData) {
  const { s } = await wajibAdmin();
  const status = teks(f, 'status');
  const { error } = await s.from('orders').update({
    status, catatan: teks(f, 'catatan') || null,
    ...(status !== 'lunas' && { paid_at: null }),
  }).eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin');
}

export type HasilAktif = { pesan: string; email?: string; password?: string; wa?: string; statusEmail?: 'ok' | 'tanpa-key' | 'gagal' } | null;

// Tandai lunas + buat akun pembeli kalau belum ada. Password baru hanya ditampilkan sekali ke admin.
export async function aktifkan(_: HasilAktif, f: FormData): Promise<HasilAktif> {
  const { s } = await wajibAdmin();
  const { data: o } = await s.from('orders').select('*').eq('id', Number(teks(f, 'id'))).single();
  if (!o) return { pesan: 'Pesanan tidak ditemukan.' };

  // Akun dibuat lewat fungsi SQL khusus admin (lihat supabase/schema.sql), jadi aplikasi tidak butuh kunci rahasia.
  const password = randomBytes(6).toString('base64url'); // 8 karakter, gampang diketik ulang
  const { data: akun, error: e1 } = await s.rpc('admin_buat_akun', { p_email: o.email, p_password: password, p_nama: o.nama, p_wa: o.wa }).single<{ user_id: string; baru: boolean }>();
  if (e1 || !akun) return { pesan: 'Gagal buat akun: ' + e1?.message };

  const { error } = await s.from('orders').update({ status: 'lunas', paid_at: new Date().toISOString(), user_id: akun.user_id }).eq('id', o.id);
  if (error) return { pesan: 'Gagal update pesanan: ' + error.message };
  const statusEmail = await kirimEmail(o.email, 'Akses Fakta Studio kamu sudah aktif', emailAktif(o, akun.baru ? password : undefined));
  revalidatePath('/admin');
  return { statusEmail, pesan: akun.baru ? 'Akses aktif, akun baru dibuat.' : 'Akses aktif (akun sudah ada, password tidak berubah).', email: o.email, password: akun.baru ? password : undefined, wa: o.wa ?? undefined };
}

// ---------- File unduhan ----------

export async function simpanFile(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('unduhan').update({
    judul: teks(f, 'judul'), versi: teks(f, 'versi') || null, catatan: teks(f, 'catatan') || null,
    kategori: teks(f, 'kategori') || 'Lainnya', urutan: Number(teks(f, 'urutan')) || 0,
    deskripsi: teks(f, 'deskripsi') || null, isi: teks(f, 'isi') || null, cara: teks(f, 'cara') || null,
  }).eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin');
}

export async function hapusFile(f: FormData) {
  const { s } = await wajibAdmin();
  const { data: row } = await s.from('unduhan').select('path').eq('id', Number(teks(f, 'id'))).single();
  if (!row) return;
  await s.storage.from('paket').remove([row.path]); // RLS storage: hanya admin
  const { error } = await s.from('unduhan').delete().eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin');
}

// ---------- Metode bayar (tampil di /checkout) ----------
// Dipanggil dari komponen klien: selalu kembalikan hasil (untuk toast), jangan lempar error.

export type DataMetode = { jenis: string; nama: string; nomor: string; atas_nama: string; petunjuk: string; gambar_url: string; aktif: boolean };
export type Hasil = { ok: boolean; pesan: string };

function cekMetode(d: DataMetode): string | null {
  if (!['bank', 'ewallet', 'qris', 'lainnya'].includes(d.jenis)) return 'Jenis metode tidak dikenal.';
  if (!d.nama.trim()) return 'Nama wajib diisi.';
  if (d.jenis === 'bank' || d.jenis === 'ewallet') {
    if (!/^[0-9][0-9 -]{4,30}$/.test(d.nomor.trim())) return d.jenis === 'bank' ? 'Nomor rekening wajib diisi (angka).' : 'Nomor HP wajib diisi (angka).';
    if (!d.atas_nama.trim()) return 'Atas nama wajib diisi.';
  }
  if (d.jenis === 'qris' && !d.gambar_url) return 'Gambar QRIS wajib diunggah.';
  if (d.jenis === 'lainnya' && !d.petunjuk.trim()) return 'Isi petunjuk bayar untuk metode ini.';
  return null;
}
const bersih = (d: DataMetode) => {
  const pakaiNomor = d.jenis === 'bank' || d.jenis === 'ewallet';
  return {
    jenis: d.jenis, nama: d.nama.trim(), aktif: d.aktif,
    nomor: pakaiNomor ? d.nomor.trim() : null, atas_nama: pakaiNomor || d.jenis === 'lainnya' ? d.atas_nama.trim() || null : null,
    petunjuk: d.petunjuk.trim() || null, gambar_url: d.jenis === 'qris' ? d.gambar_url : null,
  };
};
const segar = () => { revalidatePath('/admin'); revalidatePath('/checkout'); };

export async function simpanMetode(id: number | null, d: DataMetode): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const salah = cekMetode(d);
  if (salah) return { ok: false, pesan: salah };
  if (id) {
    const { error } = await s.from('metode_bayar').update(bersih(d)).eq('id', id);
    if (error) return { ok: false, pesan: 'Gagal menyimpan: ' + error.message };
  } else {
    const { data: akhir } = await s.from('metode_bayar').select('urutan').order('urutan', { ascending: false }).limit(1).maybeSingle();
    const { error } = await s.from('metode_bayar').insert({ ...bersih(d), urutan: (akhir?.urutan ?? 0) + 1 });
    if (error) return { ok: false, pesan: 'Gagal menambah: ' + error.message };
  }
  segar();
  return { ok: true, pesan: id ? `${d.nama} tersimpan.` : `${d.nama} ditambahkan.` };
}

export async function aktifMetode(id: number, aktif: boolean): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').update({ aktif }).eq('id', id);
  if (error) return { ok: false, pesan: 'Gagal mengubah status: ' + error.message };
  segar();
  return { ok: true, pesan: aktif ? 'Metode aktif, tampil di checkout.' : 'Metode disembunyikan dari checkout.' };
}

// Pesanan lama menyimpan salinan metodenya, jadi hapus aman.
export async function hapusMetode(id: number): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').delete().eq('id', id);
  if (error) return { ok: false, pesan: 'Gagal menghapus: ' + error.message };
  segar();
  return { ok: true, pesan: 'Metode dihapus.' };
}

// Urutan tampil di checkout = urutan id di daftar ini.
export async function urutkanMetode(ids: number[]): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const hasil = await Promise.all(ids.map((id, i) => s.from('metode_bayar').update({ urutan: i + 1 }).eq('id', id)));
  const gagal = hasil.find((r) => r.error);
  if (gagal) return { ok: false, pesan: 'Gagal mengubah urutan: ' + gagal.error!.message };
  segar();
  return { ok: true, pesan: 'Urutan disimpan.' };
}

// ---------- Add-ons (produk tambahan opsional di /checkout) ----------

export type DataAddon = { nama: string; deskripsi: string; harga: number; aktif: boolean; ikon: string; gambar_url: string; badge: string };

export async function simpanAddon(id: number | null, d: DataAddon): Promise<Hasil> {
  const { s } = await wajibAdmin();
  if (!d.nama.trim()) return { ok: false, pesan: 'Nama add-on wajib diisi.' };
  if (!Number.isInteger(d.harga) || d.harga < 0) return { ok: false, pesan: 'Harga harus angka (rupiah, tanpa titik).' };
  if (d.badge.trim().length > 20) return { ok: false, pesan: 'Label maksimal 20 huruf.' };
  const isi = { nama: d.nama.trim(), deskripsi: d.deskripsi.trim() || null, harga: d.harga, aktif: d.aktif, ikon: d.ikon || null, gambar_url: d.gambar_url || null, badge: d.badge.trim() || null };
  if (id) {
    const { error } = await s.from('addons').update(isi).eq('id', id);
    if (error) return { ok: false, pesan: 'Gagal menyimpan: ' + error.message };
  } else {
    const { data: akhir } = await s.from('addons').select('urutan').order('urutan', { ascending: false }).limit(1).maybeSingle();
    const { error } = await s.from('addons').insert({ ...isi, urutan: (akhir?.urutan ?? 0) + 1 });
    if (error) return { ok: false, pesan: 'Gagal menambah: ' + error.message };
  }
  segar();
  return { ok: true, pesan: id ? `${isi.nama} tersimpan.` : `${isi.nama} ditambahkan.` };
}

export async function aktifAddon(id: number, aktif: boolean): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const { error } = await s.from('addons').update({ aktif }).eq('id', id);
  if (error) return { ok: false, pesan: 'Gagal mengubah status: ' + error.message };
  segar();
  return { ok: true, pesan: aktif ? 'Add-on tampil di checkout.' : 'Add-on disembunyikan dari checkout.' };
}

export async function hapusAddon(id: number): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const { error } = await s.from('addons').delete().eq('id', id);
  if (error) return { ok: false, pesan: 'Gagal menghapus: ' + error.message };
  segar();
  return { ok: true, pesan: 'Add-on dihapus.' };
}

export async function urutkanAddon(ids: number[]): Promise<Hasil> {
  const { s } = await wajibAdmin();
  const hasil = await Promise.all(ids.map((id, i) => s.from('addons').update({ urutan: i + 1 }).eq('id', id)));
  const gagal = hasil.find((r) => r.error);
  if (gagal) return { ok: false, pesan: 'Gagal mengubah urutan: ' + gagal.error!.message };
  segar();
  return { ok: true, pesan: 'Urutan disimpan.' };
}
