import { keluar } from './aksi';

// Ikon garis 20px (stroke currentColor).
const P: Record<string, string> = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  bag: 'M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0',
  users: 'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8',
  file: 'M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7zM14 3v4h4M12 11v6M9.5 14.5 12 17l2.5-2.5',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 1 2-2h13',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6z',
  key: 'M15 7a4 4 0 1 1-3.9 5H4v3h3v3h3v-3h1.1A4 4 0 0 1 15 7m1 3h.01',
  out: 'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10',
  menu: 'M4 6h16M4 12h16M4 18h16',
  x: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
};
export const Ico = ({ n }: { n: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
);

export const Mark = () => (
  <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><defs><linearGradient id="fsm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a4fd0" /><stop offset="1" stopColor="#38228a" /></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="11" fill="url(#fsm)" /><path d="M16 13.2v13.6c0 .9 1 1.5 1.8 1l10.6-6.8c.7-.5.7-1.5 0-2l-10.6-6.8c-.8-.5-1.8.1-1.8 1z" fill="#fff" /><circle cx="31" cy="9" r="5" fill="#d6f36a" stroke="#fff" strokeWidth="2" /></svg>
);

export type Menu = { href: string; label: string; ico: string; aktif?: boolean }[];

// Kerangka dashboard: sidebar kiri (desktop), menu geser (HP) tanpa JavaScript lewat checkbox.
export function Shell({ menu, judul, sub, aksi, email, children }: { menu: Menu; judul: string; sub?: string; aksi?: React.ReactNode; email?: string; children: React.ReactNode }) {
  return (
    <div className="d-app">
      <input type="checkbox" id="d-nav" className="d-tog" aria-hidden="true" />
      <label htmlFor="d-nav" className="d-scrim" aria-hidden="true" />
      <aside className="d-side">
        <a className="d-logo" href="/"><Mark /><span className="wm"><b>fakta</b><i>studio</i></span></a>
        <nav className="d-nav" aria-label="Menu">
          {menu.map((m) => (
            <a key={m.href} href={m.href} className={m.aktif ? 'on' : undefined} aria-current={m.aktif ? 'page' : undefined}><Ico n={m.ico} />{m.label}</a>
          ))}
        </nav>
        <div className="d-foot">
          {email && <p className="d-email" title={email}>{email}</p>}
          <form action={keluar}><button className="d-out"><Ico n="out" />Keluar</button></form>
        </div>
      </aside>
      <div className="d-main">
        <header className="d-head">
          <label htmlFor="d-nav" className="d-burger" aria-label="Buka menu"><Ico n="menu" /></label>
          <div className="d-title"><h1>{judul}</h1>{sub && <p>{sub}</p>}</div>
          {aksi && <div className="d-act">{aksi}</div>}
        </header>
        <main className="d-body">{children}</main>
      </div>
    </div>
  );
}
