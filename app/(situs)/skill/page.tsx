import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '../../blok';
import { rupiah, SITE_URL } from '../../config';
import { meta, Ld, SKILLS } from '../../site';
import Crumb from '../Crumb';

export const metadata: Metadata = meta({
  title: 'Katalog Skill Claude Code',
  description: 'Daftar skill Claude Code buatan Fakta Studio untuk kreator Indonesia. Mulai dari Fakta Studio, skill untuk bikin video fakta unik bersumber. Skill lain menyusul.',
  path: '/skill',
});

export default function Katalog() {
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Skill Claude Code Fakta Studio', itemListElement: SKILLS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/skill/${s.slug}`, name: s.nama })) };
  return (
    <main id="isi">
      <Ld data={list} />
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['Skill', '/skill']]} />
        <h1>Katalog skill</h1>
        <p className="lead">Tiap skill mengajari Claude Code satu jenis pekerjaan sampai beres. Dipakai di Claude Code (menu Code di aplikasi Claude Desktop) dengan langganan Claude berbayar.</p>
      </section>
      <section className="wrap s-sec">
        <div className="s-grid">
          {SKILLS.map((s) => (
            <article className="s-card" key={s.slug}>
              <Link className="s-media" href={`/skill/${s.slug}`} tabIndex={-1} aria-hidden="true"><img src={s.poster} alt="" width={720} height={1280} loading="lazy" /></Link>
              <div className="s-body">
                <span className="s-tag">{s.status === 'tersedia' ? 'Tersedia' : 'Segera hadir'}</span>
                <h2><Link href={`/skill/${s.slug}`} style={{ textDecoration: 'none' }}>{s.nama}</Link></h2>
                <p>{s.ringkas}</p>
                <p className="s-note" style={{ marginTop: 0 }}>{s.untuk}</p>
              </div>
              <div className="s-foot"><Link className="btn pri" href={`/skill/${s.slug}`}>Lihat detail <Arrow /></Link><b>{rupiah(s.harga)}</b><small>sekali bayar</small></div>
            </article>
          ))}
          <article className="s-card soon">
            <div className="s-body">
              <span className="s-tag soon">Segera hadir</span>
              <h2>Skill berikutnya</h2>
              <p>Lagi disiapkan. Info skill baru kami umumkan di Instagram dan WhatsApp.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
