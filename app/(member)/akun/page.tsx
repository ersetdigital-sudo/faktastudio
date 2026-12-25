import Link from 'next/link';
import { ChevronRight, Download, Play } from 'lucide-react';
import { muatAkun, AkunShell } from './data';
import { KATEGORI } from '../kategori';
import { format, ikonKat, ukuranTeks, skillDari, type FileRow } from './info';
import { SKILLS } from '../../site';
import { DetailFile } from './DetailFile';
import { Laci } from '../Laci';

export default async function Unduhan({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const [ctx, { f: buka }] = await Promise.all([muatAkun(), searchParams]);
  const { data } = await ctx.s.from('unduhan').select('*').order('urutan').order('created_at', { ascending: false });
  const files = (data ?? []) as FileRow[];
  const aktif = ctx.aktif;
  const perKat = (list: FileRow[]) => Object.entries(Object.groupBy(list, (f) => f.kategori))
    .sort(([a], [b]) => (KATEGORI.indexOf(a) + 1 || 99) - (KATEGORI.indexOf(b) + 1 || 99));
  // Urutan skill mengikuti katalog situs; skill yang belum terdaftar ditaruh di akhir.
  const urutSkill = (s: string) => SKILLS.findIndex((x) => x.slug === s) + 1 || 99;
  const perSkill = Object.entries(Object.groupBy(files, skillDari)).sort(([a], [b]) => urutSkill(a) - urutSkill(b))
    .map(([slug, list]) => ({ slug, nama: SKILLS.find((x) => x.slug === slug)?.nama ?? slug, grup: perKat(list!) }));
  // "Terbaru" hanya kalau ada file lama di kategori yang sama (selisih > 1 jam), supaya unggahan sekaligus tidak ditandai.
  const terbaru = (list: FileRow[], f: FileRow) => {
    const t = list.map((x) => +new Date(x.created_at));
    return +new Date(f.created_at) === Math.max(...t) && Math.min(...t) < Math.max(...t) - 3600e3;
  };

  return (
    <AkunShell href="/akun" ctx={ctx} judul="Unduhan" sub={aktif ? `Halo, ${ctx.nama}! Akses kamu aktif. Klik file untuk lihat detailnya.` : 'Akses belum aktif. Kalau sudah transfer, kabari kami via WhatsApp ya.'}>
      {aktif && (
        <section className="m-card d-tonton">
          <div><b>Baru pertama kali? Tonton tutorialnya dulu</b><p className="m-muted">2 menit, dari pasang skill sampai siap posting.</p></div>
          <Link className="btn pri sm" href="/akun/panduan#tutorial"><Play size={16} strokeWidth={2} aria-hidden />Tonton</Link>
        </section>
      )}
      <section className="m-card" id="unduhan">
        {aktif && <p style={{ marginBottom: 16, fontWeight: 600 }}>Pilih satu gaya, lalu unduh dua filenya: baca panduannya dulu, baru pasang skill-nya. Belum tahu mau yang mana? Mulai dari Kartun.</p>}
        {!aktif ? <p className="m-muted">Muncul setelah pembayaran dikonfirmasi.</p> : perSkill.length ? (
          <div className="m-form" style={{ gap: 26 }}>
            {perSkill.map((sk) => (
            <div key={sk.slug} className="d-skill">
              <h2 className="d-skill-h">{sk.nama}<small>Skill</small></h2>
            <div className="m-form" style={{ gap: 18 }}>
            {sk.grup.map(([kat, list]) => { const K = ikonKat(kat); return (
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
            </div>
            ))}
          </div>
        ) : <p className="m-muted">Belum ada file. Sebentar lagi kami unggah.</p>}
      </section>
      {aktif && (() => { const f = files.find((x) => String(x.id) === buka); return f ? <Laci tutup="/akun" judul={f.judul}><DetailFile f={f} /></Laci> : null; })()}
    </AkunShell>
  );
}
