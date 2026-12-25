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
    ? await ctx.s.from('unduhan').select(KOLOM).in('kategori', ['Video Kartun', 'Video Ilustrasi', 'Panduan', 'Skill']).order('urutan').order('created_at', { ascending: false })
    : { data: [] };
  const urut = ['Video Kartun', 'Video Ilustrasi', 'Panduan', 'Skill'];
  const files = ((data ?? []) as FileRow[]).sort((a, b) => urut.indexOf(a.kategori) - urut.indexOf(b.kategori));
  return (
    <AkunShell href="/akun/panduan" ctx={ctx} judul="Panduan" sub="Urutan dari unduh sampai video pertama">
      {ctx.aktif && (
        <section className="m-card" id="tutorial">
          <h2>Video tutorial</h2>
          <p className="m-muted" style={{ marginBottom: 14 }}>2 menit, dari pasang skill sampai video siap posting. Buat gaya Kartun dan Geng (V2.2).</p>
          <video className="d-video" src="/media/tutorial-faktoon.mp4" poster="/media/tutorial-faktoon.webp" controls playsInline preload="none" aria-label="Video tutorial Faktoon: siapkan alat, pasang skill, setup, bikin video, pilih cover, dan posting" />
        </section>
      )}
      <section className="m-card">
        <h2>Langkah singkat</h2>
        <ol className="d-step">
          <li><span>Pilih gaya: <b>Kartun</b> (tokoh bergerak) atau <b>Ilustrasi</b> (menjelaskan satu benda).</span></li>
          <li><span>Baca <b>Panduan</b> gaya itu dari awal.</span></li>
          <li><span>Pasang <b>Skill</b>-nya ke Claude Code sesuai panduan. File skill jangan diekstrak.</span></li>
          <li><span>Ketik topikmu di Claude, misalnya: bikin video tentang begadang.</span></li>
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
