import type { Metadata } from 'next';
import Link from 'next/link';
import Interaktif from '../Interaktif';
import { Arrow, Check } from '../blok';
import { rupiah } from '../config';
import { meta, Ld, orgLd, webLd, SKILLS, KOTA, PROVINSI } from '../site';

export const metadata: Metadata = meta({
  title: 'Fakta Studio: Skill Claude Code untuk Kreator Konten Indonesia',
  description: 'Fakta Studio membuat skill Claude Code berbahasa Indonesia. Skill pertama: bikin video fakta unik bersumber untuk Shorts, Reels, TikTok, dan YouTube, dari riset sampai cover dan caption.',
  path: '/', absolut: true,
});

const langkah: [string, string][] = [
  ['Pilih skill', 'Tiap skill fokus ke satu jenis pekerjaan. Sekarang tersedia Fakta Studio untuk video fakta unik.'],
  ['Pasang di Claude Code', 'Ikuti panduan PDF di paket. Claude ikut bantu cek komputermu sampai siap dipakai.'],
  ['Ngobrol, Claude yang kerjain', 'Ketik permintaan pakai bahasa sehari-hari. Kamu cek hasilnya, revisi cukup lewat chat.'],
];

export default function Beranda() {
  const fs = SKILLS[0];
  return (
    <main id="isi">
      <Ld data={[orgLd, webLd]} />
      <section className="wrap s-hero">
        <span className="kick">Skill Claude Code · bahasa Indonesia</span>
        <h1>Skill Claude Code buat <mark>kreator Indonesia</mark></h1>
        <p className="lead">Fakta Studio dari {KOTA}, {PROVINSI}, bikin skill yang mengajari Claude Code mengerjakan tugas konten dari awal sampai siap upload. Skill pertama kami fokus ke video fakta unik yang faktanya bersumber.</p>
      </section>

      <section className="wrap s-sec" aria-labelledby="unggulan">
        <div className="s-home-skill">
          <div className="dev ph">
            <video className="auto" src={fs.video} poster={fs.poster} muted loop playsInline preload="none" aria-label="Contoh hasil Fakta Studio: video pendek kenapa motong bawang bikin nangis"></video>
            <button className="snd" type="button">Nyalakan suara</button>
          </div>
          <div className="s-home-info">
            <span className="s-tag">Skill pertama · tersedia</span>
            <h2 id="unggulan" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>{fs.nama}</h2>
            <p style={{ fontSize: 17, color: 'var(--ink2)' }}>{fs.ringkas}</p>
            <ul className="s-ticks">
              <li><Check />Riset bersumber</li><li><Check />2 template</li><li><Check />Sekali bayar {rupiah(fs.harga)}</li><li><Check />Update gratis</li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link className="btn pri lg" href={`/skill/${fs.slug}`}>Lihat {fs.nama} <Arrow /></Link>
              <Link className="btn out lg" href="/skill">Semua skill</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="head center"><h2>Cara kerja skill Fakta Studio</h2><p className="lead">Skill itu paket instruksi dan file untuk Claude Code. Begitu dipasang, Claude tahu persis cara mengerjakan tugasnya.</p></div>
          <ol className="steps">
            {langkah.map(([t, d], i) => <li className="card step" key={t}><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
          <p className="s-note center">Butuh langganan Claude berbayar untuk Claude Code. Skill tidak jalan di chat Claude biasa.</p>
        </div>
      </section>

      <section className="band final-wrap">
        <div className="wrap">
          <div className="final">
            <div><h2>Ada pertanyaan dulu?</h2><p>Baca FAQ, cek harga, atau kenalan dulu sama kami di {KOTA}, {PROVINSI}.</p></div>
            <div className="ctas"><Link className="btn pri lg" href="/harga">Lihat harga <Arrow /></Link><Link className="btn out lg" href="/faq">Baca FAQ</Link></div>
          </div>
        </div>
      </section>
      <Interaktif />
    </main>
  );
}
