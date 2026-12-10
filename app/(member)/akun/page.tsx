import { muatAkun, AkunShell } from './data';
import { KATEGORI } from '../kategori';
import { BookOpen, Download, FileCode2, Folder, MessageSquareText, Package, ScrollText, Sparkles } from 'lucide-react';

const IKON_KAT: Record<string, typeof Folder> = { Skill: Sparkles, Panduan: BookOpen, Prompt: MessageSquareText, 'Instruksi project': FileCode2, Lisensi: ScrollText, 'Paket lengkap': Package };

export default async function Unduhan() {
  const ctx = await muatAkun();
  const { data: files } = await ctx.s.from('unduhan').select('id, judul, versi, catatan, kategori, urutan, created_at').order('urutan').order('created_at', { ascending: false });
  const aktif = ctx.aktif;
  const grup = Object.entries(Object.groupBy(files ?? [], (f) => f.kategori))
    .sort(([a], [b]) => (KATEGORI.indexOf(a) + 1 || 99) - (KATEGORI.indexOf(b) + 1 || 99));
  // "Terbaru" hanya kalau ada file lama di kategori yang sama (selisih > 1 jam), supaya unggahan sekaligus tidak ditandai.
  const terbaru = (list: { created_at: string }[], f: { created_at: string }) => {
    const t = list.map((x) => +new Date(x.created_at));
    return +new Date(f.created_at) === Math.max(...t) && Math.min(...t) < Math.max(...t) - 3600e3;
  };

  return (
    <AkunShell href="/akun" ctx={ctx} judul="Unduhan" sub={aktif ? `Halo, ${ctx.profil?.nama || 'kak'}! Akses kamu aktif.` : 'Akses belum aktif. Kalau sudah transfer, kabari kami via WhatsApp ya.'}>
      <section className="m-card" id="unduhan">
                {!aktif ? <p className="m-muted">Muncul setelah pembayaran dikonfirmasi.</p> : grup.length ? (
          <div className="m-form" style={{ gap: 18 }}>
            {grup.map(([kat, list]) => { const K = IKON_KAT[kat] ?? Folder; return (
              <div key={kat}>
                <h3 className="d-kat"><span><K size={18} strokeWidth={1.75} aria-hidden /></span>{kat}</h3>
                <ul className="m-list">
                  {list!.map((f) => (
                    <li key={f.id} className="m-item">
                      <div><b>{f.judul}</b> {f.versi && <span className="m-tag abu">{f.versi}</span>} {terbaru(list!, f) && <span className="m-tag lunas">Terbaru</span>}{f.catatan && <p className="m-muted">{f.catatan}</p>}</div>
                      <a className="btn pri sm" href={`/unduh?id=${f.id}`}><Download size={16} strokeWidth={2} aria-hidden />Unduh</a>
                    </li>
                  ))}
                </ul>
              </div>
            ); })}
          </div>
        ) : <p className="m-muted">Belum ada file. Sebentar lagi kami unggah.</p>}
      </section>
    </AkunShell>
  );
}
