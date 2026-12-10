import Link from 'next/link';
import { ChevronRight, Download } from 'lucide-react';
import { muatAkun, AkunShell } from './data';
import { KATEGORI } from '../kategori';
import { KOLOM, format, ikonKat, ukuranTeks, type FileRow } from './info';
import { DetailFile } from './DetailFile';
import { Laci } from '../Laci';

export default async function Unduhan({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const [ctx, { f: buka }] = await Promise.all([muatAkun(), searchParams]);
  const { data } = await ctx.s.from('unduhan').select(KOLOM).order('urutan').order('created_at', { ascending: false });
  const files = (data ?? []) as FileRow[];
  const aktif = ctx.aktif;
  const grup = Object.entries(Object.groupBy(files, (f) => f.kategori))
    .sort(([a], [b]) => (KATEGORI.indexOf(a) + 1 || 99) - (KATEGORI.indexOf(b) + 1 || 99));
  // "Terbaru" hanya kalau ada file lama di kategori yang sama (selisih > 1 jam), supaya unggahan sekaligus tidak ditandai.
  const terbaru = (list: FileRow[], f: FileRow) => {
    const t = list.map((x) => +new Date(x.created_at));
    return +new Date(f.created_at) === Math.max(...t) && Math.min(...t) < Math.max(...t) - 3600e3;
  };

  return (
    <AkunShell href="/akun" ctx={ctx} judul="Unduhan" sub={aktif ? `Halo, ${ctx.nama}! Akses kamu aktif. Klik file untuk lihat detailnya.` : 'Akses belum aktif. Kalau sudah transfer, kabari kami via WhatsApp ya.'}>
      <section className="m-card" id="unduhan">
        {!aktif ? <p className="m-muted">Muncul setelah pembayaran dikonfirmasi.</p> : grup.length ? (
          <div className="m-form" style={{ gap: 18 }}>
            {grup.map(([kat, list]) => { const K = ikonKat(kat); return (
              <div key={kat}>
                <h3 className="d-kat"><span><K size={18} strokeWidth={1.75} aria-hidden /></span>{kat}</h3>
                <ul className="m-list">
                  {list!.map((f) => (
                    <li key={f.id} className="m-item d-fitem">
                      <Link href={`/akun?f=${f.id}`} scroll={false} className="d-fmain">
                        <b>{f.judul}</b> {f.versi && <span className="m-tag abu">{f.versi}</span>} {terbaru(list!, f) && <span className="m-tag lunas">Terbaru</span>}
                        {(f.deskripsi || f.catatan) && <p className="m-muted d-clamp">{f.deskripsi || f.catatan}</p>}
                        <small className="d-meta">{format(f.path)}{f.ukuran ? ` · ${ukuranTeks(f.ukuran)}` : ''}<span>Lihat detail<ChevronRight size={14} strokeWidth={2} aria-hidden /></span></small>
                      </Link>
                      <a className="btn pri sm" href={`/unduh?id=${f.id}`}><Download size={16} strokeWidth={2} aria-hidden />Unduh</a>
                    </li>
                  ))}
                </ul>
              </div>
            ); })}
          </div>
        ) : <p className="m-muted">Belum ada file. Sebentar lagi kami unggah.</p>}
      </section>
      {aktif && (() => { const f = files.find((x) => String(x.id) === buka); return f ? <Laci tutup="/akun" judul={f.judul}><DetailFile f={f} /></Laci> : null; })()}
    </AkunShell>
  );
}
