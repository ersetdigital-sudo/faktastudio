import Link from 'next/link';
import { WA_URL } from '../config';
import { NAV, SKILLS, INSTAGRAM, IG_HANDLE, YOUTUBE, WA_TAMPIL_LOKAL, KOTA, PROVINSI } from '../site';
import { SosIkon } from '../logos';
import { Arrow, Wordmark } from '../blok';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap fcols">
        <div>
          <Link className="logo" href="/" aria-label="Faktoon, ke beranda"><Wordmark /></Link>
          <p>Skill Claude Code untuk kreator Indonesia. Dibuat di {KOTA}, {PROVINSI}.</p>
        </div>
        <div><h4>Menu</h4>{NAV.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</div>
        <div><h4>Skill</h4>{SKILLS.map((s) => <Link key={s.slug} href={s.href}>{s.nama}</Link>)}<Link href="/masuk" prefetch={false}>Masuk member</Link></div>
        <div className="fcontact">
          <h4>Kontak</h4>
          <p className="fwa">WhatsApp <b>{WA_TAMPIL_LOKAL}</b></p>
          <div className="s-sos">
            <a className="s-sosb" href={YOUTUBE} target="_blank" rel="noopener noreferrer me" aria-label="YouTube @animasidarikode" title="YouTube"><SosIkon name="youtube" /></a>
            <a className="s-sosb" href={INSTAGRAM} target="_blank" rel="noopener noreferrer me" aria-label={`Instagram ${IG_HANDLE}`} title="Instagram"><SosIkon name="instagram" /></a>
          </div>
          <p className="fwa">{KOTA}, {PROVINSI}</p>
          <a className="btn pri fwa-btn" href={WA_URL} rel="noopener">Chat WhatsApp <Arrow /></a>
        </div>
      </div>
      <div className="wrap fbot"><span>© 2026 Faktoon</span><span>Bukan produk resmi Anthropic, Remotion, ElevenLabs, atau Tripo. YouTube, Instagram, dan TikTok adalah merek milik pemiliknya. Situs ini memakai Meta Pixel untuk mengukur hasil iklan.</span></div>
    </footer>
  );
}
