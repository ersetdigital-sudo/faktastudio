import type { Metadata } from 'next';
import { BadgeCheck, Languages, MapPin, MessageCircle, ScrollText, ShieldCheck, Camera, type LucideIcon } from 'lucide-react';
import { SITE_URL, BUY_URL, WA_URL } from '../../config';
import { orgLd, Ld, INSTAGRAM as IG, WA_TAMPIL_LOKAL } from '../../site';
import { Arrow } from '../../blok';

// Halaman Tentang kami. Header dan footer dari layout situs, gaya dari globals.css (.tt-*).
const TITLE = 'Tentang Kami: Faktoon dari Sumedang, Jawa Barat';
const DESC = 'Faktoon, brand dari Sumedang, Jawa Barat, membuat paket skill Claude Code berbahasa Indonesia untuk bikin video fakta bersumber, dari riset sampai caption.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/tentang' },
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Faktoon', title: TITLE, description: DESC, url: '/tentang', images: [{ url: '/media/og-faktoon.jpg', width: 1200, height: 630, alt: 'Tentang Faktoon' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/media/og-faktoon.jpg'] },
};

const org = orgLd;
const ld = [
  { '@context': 'https://schema.org', '@type': 'AboutPage', name: TITLE, description: DESC, url: `${SITE_URL}/tentang`, inLanguage: 'id', about: { '@id': org['@id'] }, mainEntity: org },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Tentang kami', item: `${SITE_URL}/tentang` },
  ] },
];

const nilai: [LucideIcon, string, string][] = [
  [BadgeCheck, 'Fakta harus bersumber', 'Tiap fakta dicek ke sumber asli. Yang belum pasti ditandai, dan sumbernya ditulis di teks postingan.'],
  [ShieldCheck, 'Jujur soal syarat', 'Butuh Claude Code dengan langganan Claude berbayar dan beberapa program gratis. Semua kami tulis sebelum kamu beli.'],
  [ScrollText, 'Tidak menjanjikan viral', 'Skill mempercepat produksi dan menjaga gaya tetap konsisten. Views dan penjualan bergantung pada banyak hal di luar paket.'],
  [Languages, 'Bahasa Indonesia', 'Dibuat untuk kreator edukasi, guru dan dosen, UMKM, serta agensi dan admin media sosial di Indonesia.'],
];


export default function Tentang() {
  return (
    <>
      <Ld data={ld} />
      <main className="tt" id="isi">
        <section className="tt-hero">
          <div className="wrap tt-hero-in">
            <nav className="tt-crumb" aria-label="Remah roti"><a href="/">Beranda</a><span aria-hidden="true">/</span><span aria-current="page">Tentang kami</span></nav>
            <span className="kick">Tentang kami</span>
            <h1>Kami bikin Claude jadi <mark>tim produksi video fakta</mark> kamu</h1>
            <p className="lead">Faktoon adalah brand dari Sumedang, Jawa Barat, yang membuat skill Claude Code berbahasa Indonesia. Paket kami berisi dua skill, Faktoon Kartun dan Faktoon Ilustrasi, yang membantu kreator bikin video fakta bersumber dari riset sampai siap upload.</p>
            <ul className="tt-chips">
              <li><MapPin size={17} strokeWidth={2} aria-hidden />Sumedang, Jawa Barat</li>
              <li><Languages size={17} strokeWidth={2} aria-hidden />Bahasa Indonesia</li>
              <li><BadgeCheck size={17} strokeWidth={2} aria-hidden />Fakta bersumber</li>
            </ul>
          </div>
        </section>

        <section className="band">
          <div className="wrap tt-cerita">
            <div>
              <span className="kick">Kenapa kami bikin ini</span>
              <h2>Satu video fakta itu banyak banget tahapnya</h2>
            </div>
            <div className="tt-prose">
              <p>Riset, menulis naskah, mengisi suara, animasi, subtitle, cover, sampai caption untuk tiap platform. Kalau dikerjakan sendiri, idenya sering keburu basi sebelum videonya jadi.</p>
              <p>Faktoon merangkum tahapan itu jadi <b>dua skill untuk Claude Code</b>: satu untuk video yang menjelaskan, satu (Faktoon Kartun) untuk video kartun yang bercerita, termasuk gaya Geng dengan tokoh kartun milikmu sendiri. Kamu cukup ketik topik dan siapkan suara, Claude yang mengerjakan sisanya, lalu kamu tinggal mengecek hasilnya sebelum upload.</p>
              <p>Gampangnya, skill itu buku resep plus perkakas. Begitu dipasang, Claude tahu persis cara bikin video fakta dengan gaya yang sama di setiap episode.</p>
            </div>
          </div>
        </section>

        <section className="band tint">
          <div className="wrap">
            <div className="head center"><span className="kick">Yang kami pegang</span><h2>Prinsip kerja Faktoon</h2></div>
            <div className="tt-nilai">
              {nilai.map(([I, t, d]) => (
                <article className="wcard" key={t}>
                  <div className="wtop"><span className="wico"><I size={28} strokeWidth={2} aria-hidden /></span></div>
                  <h3>{t}</h3><p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="head center"><span className="kick">Kenalan lebih dekat</span><h2>Ngobrol langsung sama kami</h2><p className="lead">Mau tanya sebelum beli, konfirmasi pembayaran, atau minta bantuan akses member? Paling cepat lewat WhatsApp.</p></div>
            <div className="tt-kontak">
              <a className="tt-k" href={WA_URL} rel="noopener"><span className="tt-ki"><MessageCircle size={24} strokeWidth={2} aria-hidden /></span><span><small>WhatsApp</small><b>{WA_TAMPIL_LOKAL}</b></span><Arrow /></a>
              <a className="tt-k" href={IG} rel="noopener me" target="_blank"><span className="tt-ki"><Camera size={24} strokeWidth={2} aria-hidden /></span><span><small>Instagram</small><b>@animasidarikode</b></span><Arrow /></a>
              <div className="tt-k"><span className="tt-ki"><MapPin size={24} strokeWidth={2} aria-hidden /></span><span><small>Lokasi</small><b>Sumedang, Jawa Barat</b></span></div>
            </div>
          </div>
        </section>

        <section className="band final-wrap">
          <div className="wrap">
            <div className="final">
              <div><h2>Siap bikin video fakta pertamamu?</h2><p>Lihat contoh hasil, isi paket, dan harganya di halaman utama.</p></div>
              <div className="ctas"><a className="btn pri lg" href={BUY_URL} rel="noopener">Beli paket <Arrow /></a><a className="btn out lg" href="/#contoh">Lihat contoh</a></div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
