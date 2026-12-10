'use server';
import { redirect } from 'next/navigation';
import { sb } from './sb';
import { BATAS_BAYAR_JAM, PRICE, PRODUK } from '../config';
import { EMAIL_ADMIN, emailAdmin, emailPembeli, kirimEmail, type Pesanan } from '../lib/email';

const teks = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// Pembeli tanpa login: pesanan dibuat lewat fungsi SQL buat_pesanan_v2 (validasi + rem spam di database).
// Harga & produk selalu dari config.ts, bukan dari form.
export async function buatPesanan(f: FormData) {
  if (teks(f, 'website')) redirect('/checkout?galat=sibuk'); // jebakan bot
  const s = await sb();
  const isian = { p_nama: teks(f, 'nama'), p_email: teks(f, 'email'), p_wa: teks(f, 'wa'), p_metode: Number(teks(f, 'metode')) || 0, p_produk: PRODUK, p_harga: PRICE };
  // Add-on: hanya id yang dikirim, harga & nama diambil database (tidak bisa diakali dari form).
  const addons = [...new Set(f.getAll('addon').map((x) => Number(x)).filter((n) => Number.isInteger(n) && n > 0))].slice(0, 20);
  const { data, error } = await s.rpc('buat_pesanan_v2', { ...isian, p_batas_jam: BATAS_BAYAR_JAM, p_addons: addons });
  if (error || !data) {
    const kode = ['nama', 'email', 'wa', 'metode', 'sibuk'].find((k) => error?.message === k) ?? 'gagal';
    const q = new URLSearchParams({ galat: kode, nama: teks(f, 'nama'), email: teks(f, 'email'), wa: teks(f, 'wa') });
    redirect(`/checkout?${q}`);
  }
  // Email gagal tidak menggagalkan pesanan.
  const o = await ambil(String(data));
  if (o) await Promise.allSettled([
    kirimEmail(o.email, `Pesanan FS-${o.id}: tinggal bayar`, emailPembeli(o, String(data))),
    kirimEmail(EMAIL_ADMIN, `Pesanan baru FS-${o.id}`, emailAdmin(o, 'baru')),
  ]);
  redirect(`/bayar/${data}`);
}

async function ambil(token: string) {
  try {
    const { data } = await (await sb()).rpc('lihat_pesanan_v2', { p_token: token }).maybeSingle<Pesanan & { created_at: string }>();
    if (data && !data.batas_bayar) data.batas_bayar = new Date(new Date(data.created_at).getTime() + BATAS_BAYAR_JAM * 3600e3).toISOString();
    return data;
  } catch { return null; }
}

// Pembeli klik "Saya sudah bayar" (bukti opsional, sudah diunggah dari browser ke folder tokennya).
export async function laporBayar(token: string, bukti: string | null) {
  if (!UUID.test(token)) return { ok: false };
  const s = await sb();
  const { data, error } = await s.rpc('lapor_bayar', { p_token: token, p_bukti: bukti });
  const ok = !error && !!data;
  if (ok) { const o = await ambil(token); if (o) await kirimEmail(EMAIL_ADMIN, `FS-${o.id} lapor sudah bayar`, emailAdmin(o, 'lapor')); }
  return { ok };
}
