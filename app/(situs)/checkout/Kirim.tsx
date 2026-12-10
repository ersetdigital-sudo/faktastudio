'use client';
import { useFormStatus } from 'react-dom';
import { TotalLive } from './Addons';

// Di HP tombol ini menempel di bawah layar bersama total bayar.
export function Kirim({ dasar }: { dasar: number }) {
  const { pending } = useFormStatus();
  return (
    <div className="c-bar">
      <span className="c-bar-total"><small>Total</small><b><TotalLive dasar={dasar} /></b></span>
      <button className="btn lime lg" disabled={pending}>{pending ? 'Memproses…' : <><span className="c-lg">Buat pesanan &amp; lihat cara bayar</span><span className="c-sm">Bayar sekarang</span></>}</button>
    </div>
  );
}
