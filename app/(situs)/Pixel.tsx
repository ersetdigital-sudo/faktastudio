'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { PIXEL_ID, PRICE } from '../config';

// Meta Pixel. Alamat /bayar/<token> itu pribadi dan /checkout?galat=... memuat nama & email, jadi keduanya tidak pernah dikirim ke Meta.
type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded?: boolean; version?: string; push?: unknown; disablePushState?: boolean };
const w = () => window as unknown as { fbq?: Fbq; _fbq?: Fbq };
const nyala = () => !!PIXEL_ID && location.hostname === 'faktastudio.com';

function siap() {
  if (w().fbq) return w().fbq!;
  const n = ((...a: unknown[]) => { if (n.callMethod) n.callMethod(...a); else n.queue.push(a); }) as Fbq;
  n.queue = []; n.loaded = true; n.version = '2.0'; n.push = n; n.disablePushState = true;
  w().fbq = w()._fbq = n;
  const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.append(s);
  n('set', 'autoConfig', false, PIXEL_ID); // jangan baca tombol & formulir otomatis
  n('init', PIXEL_ID);
  return n;
}

export default function Pixel() {
  const path = usePathname();
  useEffect(() => {
    if (!nyala() || path.startsWith('/bayar') || new URLSearchParams(location.search).has('email')) return;
    const q = siap();
    q('track', 'PageView');
    if (path === '/checkout') q('track', 'InitiateCheckout', { value: PRICE, currency: 'IDR' });
  }, [path]);
  useEffect(() => {
    // Semua tombol WhatsApp di situs. Hanya halaman asalnya yang dikirim, bukan isi pesannya.
    const klik = (e: MouseEvent) => { if ((e.target as Element).closest('a[href^="https://wa.me/"]')) catatLangkah('Contact', halaman()); };
    document.addEventListener('click', klik);
    return () => document.removeEventListener('click', klik);
  }, []);
  return null;
}

// Lewat gambar kecil dengan alamat pengganti, supaya token pesanan dan isi formulir tidak ikut.
function kirim(ev: string, dl: string, isi: Record<string, string>) {
  if (!nyala()) return;
  const k = (n: string) => document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]+)`))?.[1];
  const p = new URLSearchParams({ id: PIXEL_ID, ev, dl: location.origin + dl, ts: String(Date.now()), ...isi });
  for (const [a, b] of [['fbp', k('_fbp')], ['fbc', k('_fbc')]] as const) if (b) p.set(a, b);
  const i = new Image(); i.referrerPolicy = 'origin'; i.src = `https://www.facebook.com/tr/?${p}`;
}

// Dikirim saat pembeli menekan "Saya sudah bayar".
export const catatBeli = (kode: string, nilai: number) =>
  kirim('Purchase', '/bayar', { eid: kode, 'cd[value]': String(nilai), 'cd[currency]': 'IDR' });

const halaman = () => (location.pathname.startsWith('/bayar') ? '/bayar' : location.pathname); // token tidak ikut

// Langkah di checkout, supaya kelihatan pembeli berhenti di mana. Sekali per kunjungan. `ket` hanya nama kolom, kode galat, atau halaman, bukan isinya.
export function catatLangkah(ev: 'MulaiIsiCheckout' | 'FormBelumLengkap' | 'PencetBayar' | 'CheckoutGagal' | 'LihatCaraBayar' | 'Contact', ket = '') {
  const k = `langkah:${ev}:${ket}`;
  try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch { /* penyimpanan diblokir: tetap kirim */ }
  kirim(ev, halaman(), ket ? { 'cd[ket]': ket } : {});
}
