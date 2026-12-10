import { wajibMasuk } from '../sb';
import { gantiPassword } from '../aksi';
import { Shell, type Menu } from '../Shell';
import { PRICE, rupiah, WA_URL } from '../../config';
import { KATEGORI } from '../kategori';

const STATUS: Record<string, string> = { menunggu: 'Menunggu pembayaran', lunas: 'Lunas', batal: 'Batal' };
const PW: Record<string, [string, string]> = { ok: ['m-ok', 'Password sudah diganti.'], pendek: ['m-err', 'Password minimal 8 karakter.'], gagal: ['m-err', 'Gagal ganti password, coba lagi.'] };

export default async function Akun({ searchParams }: { searchParams: Promise<{ pw?: string }> }) {
  const { s, user, admin, profil } = await wajibMasuk();
  const [{ data: orders }, { data: files }] = await Promise.all([
    s.from('orders').select('id, produk, harga, status, created_at, paid_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    s.from('unduhan').select('id, judul, versi, catatan, kategori, urutan, created_at').order('urutan').order('created_at', { ascending: false }),
  ]);
  // Admin = pratinjau baca-saja: lihat tampilan pembeli lunas dengan pesanan contoh, tanpa ganti login.
  const pratinjau = admin && !orders?.length;
  const daftar = pratinjau ? [{ id: 0, produk: 'Fakta Studio V2 (contoh)', harga: PRICE, status: 'lunas', created_at: new Date().toISOString(), paid_at: null }] : orders;
  const aktif = pratinjau || orders?.some((o) => o.status === 'lunas');
  const grup = Object.entries(Object.groupBy(files ?? [], (f) => f.kategori))
    .sort(([a], [b]) => (KATEGORI.indexOf(a) + 1 || 99) - (KATEGORI.indexOf(b) + 1 || 99));
  // "Terbaru" hanya kalau ada file lama di kategori yang sama (selisih > 1 jam), supaya unggahan sekaligus tidak ditandai.
  const terbaru = (list: { created_at: string }[], f: { created_at: string }) => {
    const t = list.map((x) => +new Date(x.created_at));
    return +new Date(f.created_at) === Math.max(...t) && Math.min(...t) < Math.max(...t) - 3600e3;
  };
  const pw = PW[(await searchParams).pw ?? ''];

  const menu: Menu = [
    { href: '#unduhan', label: 'Unduhan', ico: 'file', aktif: true },
    { href: '#pesanan', label: 'Pesanan', ico: 'bag' },
    { href: '#panduan', label: 'Panduan', ico: 'book' },
    { href: '#lisensi', label: 'Lisensi', ico: 'shield' },
    { href: '#password', label: 'Ganti password', ico: 'key' },
    ...(admin ? [{ href: '/admin', label: 'Panel admin', ico: 'home' }] : []),
  ];

  return (
    <Shell menu={menu} judul={`Halo, ${profil?.nama || 'kak'} 👋`} sub={aktif ? 'Akses kamu aktif. Unduh paket dan update di bawah.' : 'Akses belum aktif. Kalau sudah transfer, kabari kami via WhatsApp ya.'} email={user.email}>
      {pratinjau && <p className="m-ok">Mode pratinjau: begini tampilan pembeli yang sudah lunas. Pesanan di bawah cuma contoh, dan kamu tetap login sebagai admin.</p>}
      <section className="m-card" id="unduhan">
        <h2>Unduhan</h2>
        {!aktif ? <p className="m-muted">Muncul setelah pembayaran dikonfirmasi.</p> : grup.length ? (
          <div className="m-form" style={{ gap: 18 }}>
            {grup.map(([kat, list]) => (
              <div key={kat}>
                <h3 style={{ marginTop: 0 }}>{kat}</h3>
                <ul className="m-list">
                  {list!.map((f) => (
                    <li key={f.id} className="m-item">
                      <div><b>{f.judul}</b> {f.versi && <span className="m-tag abu">{f.versi}</span>} {terbaru(list!, f) && <span className="m-tag lunas">Terbaru</span>}{f.catatan && <p className="m-muted">{f.catatan}</p>}</div>
                      <a className="btn pri sm" href={`/unduh?id=${f.id}`}>Unduh</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : <p className="m-muted">Belum ada file. Sebentar lagi kami unggah.</p>}
      </section>

      <section className="m-card" id="pesanan">
        <h2>Pesanan kamu</h2>
        {daftar?.length ? (
          <ul className="m-list">
            {daftar.map((o) => (
              <li key={o.id} className="m-item">
                <div><b>{o.produk}</b><p className="m-muted">{rupiah(o.harga)} · {new Date(o.created_at).toLocaleDateString('id-ID')}</p></div>
                <span className={`m-tag ${o.status}`}>{STATUS[o.status] ?? o.status}</span>
              </li>
            ))}
          </ul>
        ) : <p className="m-muted">Belum ada pesanan di akun ini.</p>}
      </section>

      <section className="m-card" id="panduan">
        <h2>Panduan singkat</h2>
        <ol>
          <li>Unduh <b>Panduan lengkap</b> dan ikuti dari awal. Isinya cara pasang sampai video pertama.</li>
          <li>Unduh file di kategori <b>Skill</b>, lalu pasang ke Claude Code sesuai panduan.</li>
          <li>Pakai file di kategori <b>Instruksi project</b> sesuai panduan.</li>
          <li>Mulai bikin video pakai <b>Prompt siap salin</b>.</li>
        </ol>
        <p className="m-muted">Mau semuanya sekaligus? Ambil <b>Semua file dalam satu zip</b> di kategori Paket lengkap.</p>
        <p className="m-muted">Kalau ada versi baru, file-nya muncul di bagian Unduhan. Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
      </section>

      <section className="m-card" id="lisensi">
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

      <section className="m-card" id="password">
        <h2>Ganti password</h2>
        {pw && <p className={pw[0]} style={{ marginBottom: 12 }}>{pw[1]}</p>}
        <form action={gantiPassword} className="m-form">
          <label>Password baru (minimal 8 karakter)<input className="m-in" name="password" type="password" minLength={8} autoComplete="new-password" required /></label>
          <button className="btn out">Simpan password</button>
        </form>
      </section>
    </Shell>
  );
}
