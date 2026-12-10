import type { Metadata } from 'next';
import { Arrow, DaftarFaq } from '../../blok';
import { WA_URL } from '../../config';
import { faq } from '../../content';
import { meta, Ld } from '../../site';
import Crumb from '../Crumb';

export const metadata: Metadata = meta({
  title: 'FAQ: Pertanyaan Seputar Fakta Studio',
  description: 'Jawaban pertanyaan yang sering muncul soal Fakta Studio: harga, update, syarat Claude Code berbayar, perlu coding atau tidak, video panjang YouTube, sumber fakta, dan lisensi.',
  path: '/faq',
});

const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

export default function Faq() {
  return (
    <main id="isi">
      <Ld data={ld} />
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['FAQ', '/faq']]} />
        <h1>Yang sering ditanyakan</h1>
        <p className="lead">Belum terjawab di sini? Tanya langsung, dibalas lewat WhatsApp.</p>
      </section>
      <section className="wrap s-sec faq-grid">
        <div className="faq-l"><h2 style={{ fontSize: 26 }}>Masih bingung?</h2><p>Kirim pertanyaanmu, kami bantu jelaskan sebelum kamu beli.</p><a className="btn out" href={WA_URL} rel="noopener">Tanya via WhatsApp <Arrow /></a></div>
        <DaftarFaq />
      </section>
    </main>
  );
}
