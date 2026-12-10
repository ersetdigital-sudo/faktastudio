import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Download } from 'lucide-react';
import { muatAkun, AkunShell } from '../../data';
import { KOLOM, baris, format, ikonKat, ukuranTeks, type FileRow } from '../../info';
import { WA_URL } from '../../../../config';

export default async function DetailFile({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await muatAkun();
  const { id } = await params;
  const { data } = await ctx.s.from('unduhan').select(KOLOM).eq('id', Number(id)).maybeSingle();
  const f = data as FileRow | null;
  if (!ctx.aktif) return <AkunShell href="/akun" ctx={ctx} judul="Detail file"><p className="m-card m-muted">Detail file muncul setelah pembayaran dikonfirmasi.</p></AkunShell>;
  if (!f) notFound();
  const K = ikonKat(f.kategori);
  const isi = baris(f.isi), cara = baris(f.cara);
  return (
    <AkunShell href="/akun" ctx={ctx} judul={f.judul} sub={f.kategori}>
      <Link className="d-back" href="/akun"><ArrowLeft size={16} strokeWidth={2} aria-hidden />Semua unduhan</Link>
      <section className="m-card d-file">
        <div className="d-file-h">
          <span className="d-file-ico"><K size={26} strokeWidth={1.75} aria-hidden /></span>
          <div className="d-chips">
            {f.versi && <span className="m-tag abu">{f.versi}</span>}
            <span className="m-tag abu">{format(f.path)}</span>
            {f.ukuran && <span className="m-tag abu">{ukuranTeks(f.ukuran)}</span>}
          </div>
        </div>
        {f.deskripsi && <p className="d-file-desc">{f.deskripsi}</p>}
        <a className="btn pri" href={`/unduh?id=${f.id}`}><Download size={18} strokeWidth={2} aria-hidden />Unduh {format(f.path)}{f.ukuran ? ` · ${ukuranTeks(f.ukuran)}` : ''}</a>
      </section>
      {!!isi.length && (
        <section className="m-card"><h2>Isinya</h2>
          <ul className="d-isi">{isi.map((x) => <li key={x}><CheckCircle2 size={18} strokeWidth={1.9} aria-hidden />{x}</li>)}</ul>
        </section>
      )}
      {!!cara.length && (
        <section className="m-card"><h2>Cara pakai</h2>
          <ol className="d-step">{cara.map((x) => <li key={x}>{x}</li>)}</ol>
        </section>
      )}
      <p className="m-muted">Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
    </AkunShell>
  );
}
