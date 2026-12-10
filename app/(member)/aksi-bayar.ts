'use server';
import { redirect } from 'next/navigation';
import { sb } from './sb';
import { PRICE, PRODUK } from '../config';

const teks = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// Pembeli tanpa login: pesanan dibuat lewat fungsi SQL buat_pesanan (validasi + rem spam di database).
// Harga & produk selalu dari config.ts, bukan dari form.
export async function buatPesanan(f: FormData) {
  if (teks(f, 'website')) redirect('/checkout?galat=sibuk'); // jebakan bot
  const s = await sb();
  const { data, error } = await s.rpc('buat_pesanan', {
    p_nama: teks(f, 'nama'), p_email: teks(f, 'email'), p_wa: teks(f, 'wa'),
    p_metode: Number(teks(f, 'metode')) || 0, p_produk: PRODUK, p_harga: PRICE,
  });
  if (error || !data) {
    const kode = ['nama', 'email', 'wa', 'metode', 'sibuk'].find((k) => error?.message === k) ?? 'gagal';
    const q = new URLSearchParams({ galat: kode, nama: teks(f, 'nama'), email: teks(f, 'email'), wa: teks(f, 'wa') });
    redirect(`/checkout?${q}`);
  }
  redirect(`/bayar/${data}`);
}

// Pembeli klik "Saya sudah bayar" (bukti opsional, sudah diunggah dari browser ke folder tokennya).
export async function laporBayar(token: string, bukti: string | null) {
  if (!UUID.test(token)) return { ok: false };
  const s = await sb();
  const { data, error } = await s.rpc('lapor_bayar', { p_token: token, p_bukti: bukti });
  return { ok: !error && !!data };
}
