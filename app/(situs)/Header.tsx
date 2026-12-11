'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, House, Info, LogIn, MessageCircle, X, type LucideIcon } from 'lucide-react';
import { NAV } from '../site';
import { Mark } from '../blok';

const IKON: Record<string, LucideIcon> = { '/': House, '/tentang': Info, '/kontak': MessageCircle };

// Header bersama semua halaman publik. Di HP menu jadi drawer geser dari kanan.
export default function Header() {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);
  const laci = useRef<HTMLDivElement>(null);
  const tutup = useCallback((balikFokus = true) => { setBuka(false); if (balikFokus) tombol.current?.focus(); }, []);

  useEffect(() => { setBuka(false); }, [path]); // tutup setelah pindah halaman

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('s-kunci', buka); // kunci scroll halaman di belakang
    if (!buka) return;
    const el = laci.current;
    const t = window.setTimeout(() => el?.querySelector<HTMLElement>('.s-drawer-x')?.focus(), 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); tutup(); return; }
      if (e.key !== 'Tab' || !el) return; // fokus tetap di dalam drawer
      const f = [...el.querySelectorAll<HTMLElement>('a[href],button')];
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    const lebar = () => { if (window.innerWidth > 1140) setBuka(false); };
    document.addEventListener('keydown', key); window.addEventListener('resize', lebar);
    return () => { window.clearTimeout(t); document.removeEventListener('keydown', key); window.removeEventListener('resize', lebar); };
  }, [buka, tutup]);
  useEffect(() => () => document.documentElement.classList.remove('s-kunci'), []);

  const aktif = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'));
  return (
    <header className="top s-top">
      <a className="s-skip" href="#isi">Langsung ke isi</a>
      <div className="wrap row">
        <Link className="logo" href="/" aria-label="Fakta Studio, ke beranda"><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></Link>
        <nav className="nav" aria-label="Menu utama">
          {NAV.map(([h, l]) => <Link key={h} href={h} aria-current={aktif(h) ? 'page' : undefined}>{l}</Link>)}
        </nav>
        <div className="top-cta">
          <Link className="btn out sm s-masuk" href="/masuk" prefetch={false}>Masuk</Link>
          <Link className="btn pri sm hide-s" href="/#harga">Mulai sekarang</Link>
          <button ref={tombol} type="button" className="s-burger" aria-label="Buka menu" aria-expanded={buka} aria-controls="s-laci" onClick={() => setBuka(true)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className={`s-laci${buka ? ' buka' : ''}`} id="s-laci" aria-hidden={!buka} inert={!buka}>
        <div className="s-laci-bg" onClick={() => tutup()} />
        <div ref={laci} className="s-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="s-drawer-h">
            <Link className="logo" href="/" aria-label="Fakta Studio, ke beranda" onClick={() => tutup(false)}><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></Link>
            <button type="button" className="s-drawer-x" aria-label="Tutup menu" onClick={() => tutup()}><X size={20} strokeWidth={2.4} aria-hidden="true" /></button>
          </div>
          <p className="s-drawer-lbl">Menu</p>
          <nav aria-label="Menu utama (HP)">
            {NAV.map(([h, l], i) => {
              const I = IKON[h] ?? ChevronRight;
              return (
                <Link key={h} href={h} style={{ '--i': i } as React.CSSProperties} aria-current={aktif(h) ? 'page' : undefined} onClick={() => tutup(false)}>
                  <span className="s-ik"><I size={19} strokeWidth={2.2} aria-hidden="true" /></span>
                  <span className="s-lb">{l}</span>
                  <ChevronRight className="s-cv" size={18} strokeWidth={2.4} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>
          <div className="s-drawer-cta">
            <Link className="btn pri" href="/#harga" onClick={() => tutup(false)}>Mulai sekarang <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" /></Link>
            <Link className="btn out" href="/masuk" prefetch={false} onClick={() => tutup(false)}><LogIn size={18} strokeWidth={2.4} aria-hidden="true" /> Masuk member</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
