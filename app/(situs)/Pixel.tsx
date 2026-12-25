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
  return null;
}

// Dikirim saat pembeli menekan "Saya sudah bayar". Lewat gambar kecil dengan alamat pengganti, supaya token pesanan tidak ikut.
export function catatBeli(kode: string, nilai: number) {
  if (!nyala()) return;
  const k = (n: string) => document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]+)`))?.[1];
  const p = new URLSearchParams({ id: PIXEL_ID, ev: 'Purchase', dl: `${location.origin}/bayar`, eid: kode, ts: String(Date.now()), 'cd[value]': String(nilai), 'cd[currency]': 'IDR' });
  for (const [a, b] of [['fbp', k('_fbp')], ['fbc', k('_fbc')]] as const) if (b) p.set(a, b);
  const i = new Image(); i.referrerPolicy = 'origin'; i.src = `https://www.facebook.com/tr/?${p}`;
}
