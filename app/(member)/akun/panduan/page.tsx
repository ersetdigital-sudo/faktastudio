import Link from 'next/link';
import { ChevronRight, Download } from 'lucide-react';
import { muatAkun, AkunShell } from '../data';
import { KOLOM, baris, ikonKat, ukuranTeks, type FileRow } from '../info';
import { WA_URL } from '../../../config';
import { DetailFile } from '../DetailFile';
import { Laci } from '../../Laci';

// Panduan = ringkasan isi file panduan/prompt/instruksi (dari data file asli), bukan cuma tombol unduh.
export default async function Panduan({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const [ctx, { f: buka }] = await Promise.all([muatAkun(), searchParams]);
  const { data } = ctx.aktif
    ? await ctx.s.from('unduhan').select(KOLOM).in('kategori', ['Panduan', 'Skill', 'Instruksi project', 'Prompt']).order('urutan').order('created_at', { ascending: false })
    : { data: [] };
  const urut = ['Panduan', 'Skill', 'Instruksi project', 'Prompt'];
  const files = ((data ?? []) as FileRow[]).sort((a, b) => urut.indexOf(a.kategori) - urut.indexOf(b.kategori));
  return (
    <AkunShell href="/akun/panduan" ctx={ctx} judul="Panduan" sub="Urutan dari unduh sampai video pertama">
      <section className="m-card">
        <h2>Langkah singkat</h2>
        <ol className="d-step">
          <li><span>Baca <b>Panduan lengkap</b> dari awal. Isinya cara pasang sampai video pertama.</span></li>
          <li><span>Pasang <b>Skill Fakta Studio</b> ke Claude Code sesuai panduan.</span></li>
          <li><span>Salin <b>CLAUDE.md</b> (Instruksi project) ke folder kerjamu. Opsional, tapi bikin Claude lebih konsisten.</span></li>
          <li><span>Mulai bikin video pakai <b>Prompt siap salin</b>.</span></li>
        </ol>
      </section>
      {!ctx.aktif && <p className="m-card m-muted">Ringkasan isi tiap file muncul setelah pembayaran dikonfirmasi.</p>}
      {files.map((f) => { const K = ikonKat(f.kategori); const isi = baris(f.isi); return (
        <section className="m-card" key={f.id}>
          <h3 className="d-kat"><span><K size={18} strokeWidth={1.75} aria-hidden /></span>{f.judul}{f.versi && <span className="m-tag abu">{f.versi}</span>}</h3>
          {f.deskripsi && <p className="m-muted" style={{ marginBottom: 10 }}>{f.deskripsi}</p>}
          {!!isi.length && <ul className="d-isi sm">{isi.map((x) => <li key={x}>{x}</li>)}</ul>}
          <div className="m-row" style={{ marginTop: 14 }}>
            <Link className="btn out sm" href={`/akun/panduan?f=${f.id}`} scroll={false}>Lihat detail<ChevronRight size={15} strokeWidth={2} aria-hidden /></Link>
            <a className="btn pri sm" href={`/unduh?id=${f.id}`}><Download size={16} strokeWidth={2} aria-hidden />Unduh{f.ukuran ? ` · ${ukuranTeks(f.ukuran)}` : ''}</a>
          </div>
        </section>
      ); })}
      {(() => { const f = files.find((x) => String(x.id) === buka); return f ? <Laci tutup="/akun/panduan" judul={f.judul}><DetailFile f={f} /></Laci> : null; })()}
      <p className="m-muted">Kalau ada versi baru, file-nya muncul di Unduhan. Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
    </AkunShell>
  );
}
