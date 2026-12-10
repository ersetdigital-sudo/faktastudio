import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '../../blok';
import { WA_URL } from '../../config';
import { meta, Ld, ORG_ID, KOTA, PROVINSI, INSTAGRAM, IG_HANDLE, WA_TAMPIL_LOKAL } from '../../site';
import Crumb from '../Crumb';

export const metadata: Metadata = meta({
  title: 'Kontak',
  description: `Hubungi Fakta Studio lewat WhatsApp ${WA_TAMPIL_LOKAL} atau Instagram ${IG_HANDLE}. Tanya soal skill, pembelian, atau akses member. Berbasis di ${KOTA}, ${PROVINSI}.`,
  path: '/kontak',
});

export default function Kontak() {
  return (
    <main id="isi">
      <Ld data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Kontak Fakta Studio', about: { '@id': ORG_ID } }} />
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['Kontak', '/kontak']]} />
        <h1>Kontak</h1>
        <p className="lead">Mau tanya sebelum beli, konfirmasi pembayaran, atau butuh bantuan akses member? Paling cepat lewat WhatsApp.</p>
      </section>
      <section className="wrap s-sec">
        <div className="s-kontak">
          <div className="s-card"><span className="s-tag">WhatsApp</span><b>{WA_TAMPIL_LOKAL}</b><p>Tanya produk, pembelian, dan konfirmasi transfer.</p><a className="btn pri" href={WA_URL} rel="noopener">Chat WhatsApp <Arrow /></a></div>
          <div className="s-card"><span className="s-tag">Instagram</span><b>{IG_HANDLE}</b><p>Contoh video dan kabar skill baru.</p><a className="btn out" href={INSTAGRAM} rel="noopener me" target="_blank">Buka Instagram <Arrow /></a></div>
          <div className="s-card"><span className="s-tag">Lokasi</span><b>{KOTA}, {PROVINSI}</b><p>Kami melayani pembeli online di seluruh Indonesia.</p><Link className="btn out" href="/masuk" prefetch={false}>Masuk member</Link></div>
        </div>
      </section>
    </main>
  );
}
