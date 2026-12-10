import type { Metadata } from 'next';
import Link from 'next/link';
import { Penawaran } from '../../blok';
import { PRICE, rupiah } from '../../config';
import { meta } from '../../site';
import Crumb from '../Crumb';

export const metadata: Metadata = meta({
  title: 'Harga Fakta Studio',
  description: `Harga skill Fakta Studio V2: ${rupiah(PRICE)} sekali bayar, update gratis, tanpa langganan bulanan dari kami. Cek isi paket dan alat yang perlu kamu siapkan sebelum beli.`,
  path: '/harga',
});

export default function Harga() {
  return (
    <main id="isi">
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['Harga', '/harga']]} />
        <h1>Harga</h1>
        <p className="lead">Sekali bayar, dipakai terus. Langganan Claude, ElevenLabs, dan alat lain dibayar terpisah ke penyedianya.</p>
      </section>
      <section className="wrap s-sec">
        <Penawaran />
        <p className="s-note">Mau lihat contoh video dan cara kerjanya dulu? Buka halaman <Link href="/skill/fakta-studio">Fakta Studio</Link> atau baca <Link href="/faq">FAQ</Link>.</p>
      </section>
    </main>
  );
}
