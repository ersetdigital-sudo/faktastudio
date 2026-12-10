import Link from 'next/link';
import { crumbLd, Ld } from '../site';

// Remah roti yang terlihat + JSON-LD BreadcrumbList dari data yang sama.
export default function Crumb({ items }: { items: [string, string][] }) {
  return (
    <>
      <Ld data={crumbLd(items)} />
      <nav className="s-crumb" aria-label="Remah roti">
        {items.map(([n, p], i) => i < items.length - 1
          ? <span key={p}><Link href={p}>{n}</Link> <span aria-hidden="true">›</span></span>
          : <span key={p} aria-current="page">{n}</span>)}
      </nav>
    </>
  );
}
