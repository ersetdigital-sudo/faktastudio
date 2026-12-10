import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { muatAkun, AkunShell } from '../../data';
import { KOLOM, type FileRow } from '../../info';
import { DetailFile } from '../../DetailFile';

// Tautan langsung ke satu file (cadangan; di dashboard detail dibuka sebagai drawer).
export default async function HalamanFile({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await muatAkun();
  const { id } = await params;
  if (!ctx.aktif) return <AkunShell href="/akun" ctx={ctx} judul="Detail file"><p className="m-card m-muted">Detail file muncul setelah pembayaran dikonfirmasi.</p></AkunShell>;
  const { data } = await ctx.s.from('unduhan').select(KOLOM).eq('id', Number(id)).maybeSingle();
  if (!data) notFound();
  const f = data as FileRow;
  return (
    <AkunShell href="/akun" ctx={ctx} judul={f.judul} sub={f.kategori}>
      <Link className="d-back" href="/akun"><ArrowLeft size={16} strokeWidth={2} aria-hidden />Semua unduhan</Link>
      <section className="m-card d-file"><DetailFile f={f} /></section>
    </AkunShell>
  );
}
