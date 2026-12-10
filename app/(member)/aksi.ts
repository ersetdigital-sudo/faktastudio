'use server';
import { randomBytes } from 'node:crypto';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sb, wajibAdmin, wajibMasuk } from './sb';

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

export type HasilAktif = { pesan: string; email?: string; password?: string; wa?: string } | null;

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
  revalidatePath('/admin');
  return { pesan: akun.baru ? 'Akses aktif, akun baru dibuat.' : 'Akses aktif (akun sudah ada, password tidak berubah).', email: o.email, password: akun.baru ? password : undefined, wa: o.wa ?? undefined };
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

const dataMetode = (f: FormData) => ({
  jenis: ['bank', 'ewallet', 'qris', 'lainnya'].includes(teks(f, 'jenis')) ? teks(f, 'jenis') : 'lainnya',
  nama: teks(f, 'nama'), nomor: teks(f, 'nomor') || null, atas_nama: teks(f, 'atas_nama') || null,
  petunjuk: teks(f, 'petunjuk') || null, gambar_url: teks(f, 'gambar_url') || null,
  urutan: Number(teks(f, 'urutan')) || 0, aktif: f.get('aktif') === 'on',
});

export async function tambahMetode(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').insert(dataMetode(f));
  if (error) throw new Error('Gagal simpan metode: ' + error.message);
  revalidatePath('/admin'); revalidatePath('/checkout');
  redirect('/admin?tab=metode');
}

export async function simpanMetode(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').update(dataMetode(f)).eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin'); revalidatePath('/checkout');
}

export async function aktifMetode(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').update({ aktif: teks(f, 'aktif') === '1' }).eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin'); revalidatePath('/checkout');
}

// Pesanan lama tetap menyimpan salinan metodenya, jadi hapus aman.
export async function hapusMetode(f: FormData) {
  const { s } = await wajibAdmin();
  const { error } = await s.from('metode_bayar').delete().eq('id', Number(teks(f, 'id')));
  if (error) throw new Error(error.message);
  revalidatePath('/admin'); revalidatePath('/checkout');
}
