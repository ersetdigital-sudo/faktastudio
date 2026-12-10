import { wajibMasuk } from '../sb';
import { gantiPassword, keluar } from '../aksi';
import { rupiah, WA_URL } from '../../config';

const STATUS: Record<string, string> = { menunggu: 'Menunggu pembayaran', lunas: 'Lunas', batal: 'Batal' };
const PW: Record<string, [string, string]> = { ok: ['m-ok', 'Password sudah diganti.'], pendek: ['m-err', 'Password minimal 8 karakter.'], gagal: ['m-err', 'Gagal ganti password, coba lagi.'] };

export default async function Akun({ searchParams }: { searchParams: Promise<{ pw?: string }> }) {
  const { s, user, admin, profil } = await wajibMasuk();
  const [{ data: orders }, { data: files }] = await Promise.all([
    s.from('orders').select('id, produk, harga, status, created_at, paid_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    s.from('unduhan').select('id, judul, versi, catatan, created_at').order('created_at', { ascending: false }),
  ]);
  const aktif = orders?.some((o) => o.status === 'lunas');
  const pw = PW[(await searchParams).pw ?? ''];

  return (
    <>
      <section className="m-card m-hero">
        <h2>Halo, {profil?.nama || user.email} 👋</h2>
        <p>{aktif ? 'Akses kamu aktif. Unduh paket dan update di bawah.' : 'Akses belum aktif. Kalau sudah transfer, kabari kami via WhatsApp ya.'}</p>
        <div className="m-row" style={{ marginTop: 14 }}>
          {admin && <a className="btn lime sm" href="/admin">Panel admin</a>}
          <form action={keluar}><button className="btn out sm">Keluar</button></form>
        </div>
      </section>

      <section className="m-card">
        <h2>Unduhan</h2>
        {!aktif ? <p className="m-muted">Muncul setelah pembayaran dikonfirmasi.</p> : files?.length ? (
          <ul className="m-list">
            {files.map((f) => (
              <li key={f.id} className="m-item">
                <div><b>{f.judul}</b> {f.versi && <span className="m-tag">{f.versi}</span>}{f.catatan && <p className="m-muted">{f.catatan}</p>}</div>
                <a className="btn pri sm" href={`/unduh?id=${f.id}`}>Unduh</a>
              </li>
            ))}
          </ul>
        ) : <p className="m-muted">Belum ada file. Sebentar lagi kami unggah.</p>}
      </section>

      <section className="m-card">
        <h2>Pesanan kamu</h2>
        {orders?.length ? (
          <ul className="m-list">
            {orders.map((o) => (
              <li key={o.id} className="m-item">
                <div><b>{o.produk}</b><p className="m-muted">{rupiah(o.harga)} · {new Date(o.created_at).toLocaleDateString('id-ID')}</p></div>
                <span className={`m-tag ${o.status}`}>{STATUS[o.status] ?? o.status}</span>
              </li>
            ))}
          </ul>
        ) : <p className="m-muted">Belum ada pesanan di akun ini.</p>}
      </section>

      <section className="m-card">
        <h2>Panduan singkat</h2>
        <ol>
          <li>Unduh paket, lalu ekstrak zip-nya.</li>
          <li>Buka <b>1-PANDUAN-LENGKAP.pdf</b> dan ikuti dari awal. Isinya cara pasang sampai video pertama.</li>
          <li>Pasang skill dari folder <b>2-UPLOAD-KE-CLAUDE</b> ke Claude Code, dan pakai <b>5-INSTRUKSI-PROJECT</b> sesuai panduan.</li>
          <li>Mulai bikin video pakai prompt di <b>4-PROMPT-SIAP-SALIN.pdf</b>.</li>
        </ol>
        <p className="m-muted">Kalau ada versi baru, file-nya muncul di bagian Unduhan. Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
      </section>

      <section className="m-card">
        <h2>Lisensi</h2>
        <ul>
          <li><b>Remotion:</b> gratis untuk perorangan dan perusahaan maksimal 3 orang. Tim lebih besar butuh lisensi perusahaan. Cek remotion.dev/license.</li>
          <li><b>ElevenLabs:</b> paket gratis tidak boleh untuk konten komersial.</li>
          <li><b>Prinsip penyutradaraan</b> diadaptasi dari video-director oleh win4r (MIT).</li>
          <li><b>Font di template</b> Montserrat dan JetBrains Mono, SIL OFL 1.1.</li>
          <li><b>Model Tripo</b> (opsional) milik pembuatnya dan tidak ikut paket.</li>
          <li>Teks lisensi lengkap ada di folder <b>LISENSI</b> dalam paket.</li>
        </ul>
      </section>

      <section className="m-card">
        <h2>Ganti password</h2>
        {pw && <p className={pw[0]} style={{ marginBottom: 12 }}>{pw[1]}</p>}
        <form action={gantiPassword} className="m-form">
          <label>Password baru (minimal 8 karakter)<input className="m-in" name="password" type="password" minLength={8} autoComplete="new-password" required /></label>
          <button className="btn out">Simpan password</button>
        </form>
      </section>
    </>
  );
}
