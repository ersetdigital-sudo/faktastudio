import Link from 'next/link';
import { WA_URL } from '../config';
import { NAV, SKILLS, INSTAGRAM, IG_HANDLE, WA_TAMPIL_LOKAL, KOTA, PROVINSI } from '../site';
import { Mark, Arrow } from '../blok';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap fcols">
        <div>
          <Link className="logo" href="/" aria-label="Fakta Studio, ke beranda"><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></Link>
          <p>Skill Claude Code untuk kreator Indonesia. Dibuat di {KOTA}, {PROVINSI}.</p>
        </div>
        <div><h4>Menu</h4>{NAV.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</div>
        <div><h4>Skill</h4>{SKILLS.map((s) => <Link key={s.slug} href={`/skill/${s.slug}`}>{s.nama}</Link>)}<Link href="/skill">Semua skill</Link><Link href="/masuk" prefetch={false}>Masuk member</Link></div>
        <div className="fcontact">
          <h4>Kontak</h4>
          <p className="fwa">WhatsApp <b>{WA_TAMPIL_LOKAL}</b></p>
          <a className="s-ig" href={INSTAGRAM} rel="noopener me" target="_blank">Instagram {IG_HANDLE}</a>
          <p className="fwa">{KOTA}, {PROVINSI}</p>
          <a className="btn pri fwa-btn" href={WA_URL} rel="noopener">Chat WhatsApp <Arrow /></a>
        </div>
      </div>
      <div className="wrap fbot"><span>© 2026 Fakta Studio</span><span>Bukan produk resmi Anthropic, Remotion, ElevenLabs, atau Tripo. YouTube, Instagram, dan TikTok adalah merek milik pemiliknya.</span></div>
    </footer>
  );
}
