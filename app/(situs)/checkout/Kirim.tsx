'use client';
import { useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { catatLangkah } from '../Pixel';
import { TotalLive } from './Addons';

// Di HP tombol ini menempel di bawah layar bersama total bayar.
export function Kirim({ dasar, galat }: { dasar: number; galat?: string }) {
  const { pending } = useFormStatus();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (galat) catatLangkah('CheckoutGagal', galat); }, [galat]);
  useEffect(() => {
    const f = ref.current?.closest('form');
    if (!f) return;
    const isi = () => catatLangkah('MulaiIsiCheckout');
    const kurang = (e: Event) => {
      const el = e.target as HTMLInputElement;
      catatLangkah('FormBelumLengkap', el.name);
      if (el === f.querySelector('input:invalid')) el.scrollIntoView({ block: 'center', behavior: 'instant' }); // jangan tertutup header
    };
    const pencet = () => catatLangkah('PencetBayar');
    f.addEventListener('input', isi);
    f.addEventListener('invalid', kurang, true); // 'invalid' tidak menggelembung
    f.addEventListener('submit', pencet);
    return () => { f.removeEventListener('input', isi); f.removeEventListener('invalid', kurang, true); f.removeEventListener('submit', pencet); };
  }, []);
  return (
    <div className="c-bar" ref={ref}>
      <span className="c-bar-total"><small>Total</small><b><TotalLive dasar={dasar} /></b></span>
      <button className="btn lime lg" disabled={pending}>{pending ? 'Memproses…' : <><span className="c-lg">Buat pesanan &amp; lihat cara bayar</span><span className="c-sm">Bayar sekarang</span></>}</button>
    </div>
  );
}
