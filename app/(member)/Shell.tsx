import Link from 'next/link';
import { keluar } from './aksi';
import { LogOut, Menu as MenuIco, type LucideIcon } from 'lucide-react';

// Semua ikon member area dari satu set (lucide), ukuran & stroke seragam.
export const IKON = { size: 20, strokeWidth: 1.75 } as const;

export const Mark = () => (
  <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><defs><linearGradient id="fsm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a4fd0" /><stop offset="1" stopColor="#38228a" /></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="11" fill="url(#fsm)" /><path d="M16 13.2v13.6c0 .9 1 1.5 1.8 1l10.6-6.8c.7-.5.7-1.5 0-2l-10.6-6.8c-.8-.5-1.8.1-1.8 1z" fill="#fff" /><circle cx="31" cy="9" r="5" fill="#d6f36a" stroke="#fff" strokeWidth="2" /></svg>
);

export type Menu = { href: string; label: string; Icon: LucideIcon; aktif?: boolean }[];

// Kerangka dashboard: sidebar kiri (desktop), menu geser (HP) tanpa JavaScript lewat checkbox.
export function Shell({ menu, judul, sub, aksi, email, keluar: bisaKeluar = true, children }: { menu: Menu; judul: string; sub?: string; aksi?: React.ReactNode; email?: string; keluar?: boolean; children: React.ReactNode }) {
  return (
    <div className="d-app">
      <input type="checkbox" id="d-nav" className="d-tog" aria-hidden="true" />
      <label htmlFor="d-nav" className="d-scrim" aria-hidden="true" />
      <aside className="d-side">
        <Link className="d-logo" href="/"><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></Link>
        <nav className="d-nav" aria-label="Menu">
          {menu.map((m) => (
            <Link key={m.href} href={m.href} prefetch className={m.aktif ? 'on' : undefined} aria-current={m.aktif ? 'page' : undefined}><m.Icon {...IKON} aria-hidden />{m.label}</Link>
          ))}
        </nav>
        <div className="d-foot">
          {email && <p className="d-email" title={email}>{email}</p>}
          {bisaKeluar && <form action={keluar}><button className="d-out"><LogOut {...IKON} aria-hidden />Keluar</button></form>}
        </div>
      </aside>
      <div className="d-main">
        <header className="d-head">
          <label htmlFor="d-nav" className="d-burger" aria-label="Buka menu"><MenuIco {...IKON} aria-hidden /></label>
          <div className="d-title"><h1>{judul}</h1>{sub && <p>{sub}</p>}</div>
          {aksi && <div className="d-act">{aksi}</div>}
        </header>
        <main className="d-body">{children}</main>
      </div>
    </div>
  );
}
