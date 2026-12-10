import { muatAkun, AkunShell } from '../data';
import { WA_URL } from '../../../config';

export default async function Panduan() {
  const ctx = await muatAkun();
  return (
    <AkunShell href="/akun/panduan" ctx={ctx} judul="Panduan" sub="Langkah singkat dari unduh sampai video pertama">
      <section className="m-card" id="panduan">
                <ol>
          <li>Unduh <b>Panduan lengkap</b> dan ikuti dari awal. Isinya cara pasang sampai video pertama.</li>
          <li>Unduh file di kategori <b>Skill</b>, lalu pasang ke Claude Code sesuai panduan.</li>
          <li>Pakai file di kategori <b>Instruksi project</b> sesuai panduan.</li>
          <li>Mulai bikin video pakai <b>Prompt siap salin</b>.</li>
        </ol>
        <p className="m-muted">Mau semuanya sekaligus? Ambil <b>Semua file dalam satu zip</b> di kategori Paket lengkap.</p>
        <p className="m-muted">Kalau ada versi baru, file-nya muncul di bagian Unduhan. Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
      </section>
    </AkunShell>
  );
}
