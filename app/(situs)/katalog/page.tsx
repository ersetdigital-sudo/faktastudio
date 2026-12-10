import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '../../blok';
import { rupiah, SITE_URL } from '../../config';
import { BadgeCheck, FolderDown, RefreshCw } from 'lucide-react';
import { meta, Ld, SKILLS } from '../../site';
import Crumb from '../Crumb';
import { CoverSkill } from '../../cover';

export const metadata: Metadata = meta({
  title: 'Katalog Skill Claude Code',
  description: 'Daftar skill Claude Code buatan Fakta Studio untuk kreator Indonesia. Mulai dari Fakta Studio, skill untuk bikin video fakta unik bersumber. Skill lain menyusul.',
  path: '/katalog',
});

export default function Katalog() {
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Skill Claude Code Fakta Studio', itemListElement: SKILLS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${s.href}`, name: s.nama })) };
  return (
    <main id="isi">
      <Ld data={list} />
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['Katalog', '/katalog']]} />
        <h1>Katalog skill</h1>
        <p className="lead">Tiap skill mengajari Claude Code satu jenis pekerjaan sampai beres. Dipakai di Claude Code (menu Code di aplikasi Claude Desktop) dengan langganan Claude berbayar.</p>
        <ul className="k-trust">
          <li><BadgeCheck size={20} strokeWidth={2} aria-hidden /><span><b>Sekali bayar</b>Bukan langganan</span></li>
          <li><RefreshCw size={20} strokeWidth={2} aria-hidden /><span><b>Update gratis</b>Versi baru ikut terkirim</span></li>
          <li><FolderDown size={20} strokeWidth={2} aria-hidden /><span><b>Unduh di member area</b>File dan panduan di satu tempat</span></li>
        </ul>
      </section>
      <section className="wrap s-sec">
        <div className="s-grid">
          {SKILLS.map((s) => (
            <article className="s-card k-card" key={s.slug}>
              <Link className="s-media k-cover" href={s.href} tabIndex={-1} aria-hidden="true"><CoverSkill slug={s.slug} nama={s.nama} /></Link>
              <div className="s-body">
                <div className="k-badges"><span className="s-tag">{s.status === 'tersedia' ? 'Tersedia' : 'Segera hadir'}</span><span className="s-tag soon">{s.untuk.split(' untuk ')[0]}</span></div>
                <h2><Link href={s.href} style={{ textDecoration: 'none' }}>{s.nama}</Link></h2>
                <p>{s.ringkas}</p>
                <p className="s-note" style={{ marginTop: 0 }}>{s.untuk}</p>
              </div>
              <div className="s-foot k-foot"><span className="k-harga"><b>{rupiah(s.harga)}</b><small>sekali bayar</small></span><Link className="btn pri" href={s.href}>Detail <Arrow /></Link></div>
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
