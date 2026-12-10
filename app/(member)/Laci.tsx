import Link from 'next/link';
import { X } from 'lucide-react';
import { IKON } from './Shell';
import { EscTutup } from './EscTutup';

// Drawer bersama admin & pelanggan. Tutup = link balik (klik X, klik luar, atau Esc), tanpa ganti posisi scroll.
// Di HP tampil sebagai bottom sheet.
export const Laci = ({ tutup, judul, children }: { tutup: string; judul: string; children: React.ReactNode }) => (
  <div className="d-drawer" role="dialog" aria-modal="true" aria-label={judul}>
    <Link href={tutup} scroll={false} className="d-drawer-luar" aria-label="Tutup" />
    <section>
      <header><h2>{judul}</h2><Link className="d-x" href={tutup} scroll={false} aria-label="Tutup"><X {...IKON} aria-hidden /></Link></header>
      {children}
    </section>
    <EscTutup href={tutup} />
  </div>
);
