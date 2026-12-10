'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { NAV } from '../site';
import { Mark } from '../blok';

// Header bersama semua halaman publik. Menu HP pakai <details>, tetap jalan tanpa JavaScript.
export default function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [path]); // tutup menu HP setelah pindah halaman
  useEffect(() => { // Esc menutup drawer, halaman di belakang tidak ikut scroll
    const el = menu.current; if (!el) return;
    const ubah = () => document.documentElement.classList.toggle('s-kunci', el.open);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') el.open = false; };
    el.addEventListener('toggle', ubah); document.addEventListener('keydown', esc);
    return () => { el.removeEventListener('toggle', ubah); document.removeEventListener('keydown', esc); document.documentElement.classList.remove('s-kunci'); };
  }, []);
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
          <details className="s-menu" ref={menu}>
            <summary aria-label="Buka menu"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></summary>
            <div className="s-drawer" role="dialog" aria-label="Menu">
              <div className="s-drawer-h">
                <Link className="logo" href="/" aria-label="Fakta Studio, ke beranda"><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></Link>
                <button type="button" className="s-drawer-x" aria-label="Tutup menu" onClick={() => { if (menu.current) menu.current.open = false; }}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
              </div>
              <nav aria-label="Menu utama (HP)">
                {NAV.map(([h, l]) => <Link key={h} href={h} aria-current={aktif(h) ? 'page' : undefined}>{l}<span aria-hidden="true">›</span></Link>)}
              </nav>
              <div className="s-drawer-cta">
                <Link className="btn pri" href="/#harga">Mulai sekarang</Link>
                <Link className="btn out" href="/masuk" prefetch={false}>Masuk member</Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
