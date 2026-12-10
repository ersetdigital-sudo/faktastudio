import { wajibAdmin } from '../sb';
import { hapusFile, simpanFile, simpanPesanan, tambahPesanan } from '../aksi';
import { Aktifkan, Upload } from './Klien';
import { KATEGORI } from '../kategori';
import { Shell, IKON, type Menu } from '../Shell';
import { CircleCheckBig, Clock3, Eye, FolderDown, LayoutDashboard, Plus, ShoppingBag, UserRound, Users, X } from 'lucide-react';
import { PRICE, rupiah } from '../../config';

type Q = { tab?: string; q?: string; status?: string; tambah?: string };
type Order = { id: number; user_id: string | null; nama: string; wa: string | null; email: string; produk: string; harga: number; status: string; catatan: string | null; paid_at: string | null; created_at: string };

const JUDUL: Record<string, [string, string]> = {
  ringkasan: ['Ringkasan', 'Kondisi penjualan hari ini'],
  pesanan: ['Pesanan', 'Cek transfer, lalu aktifkan akses pembeli'],
  pelanggan: ['Pelanggan', 'Semua orang yang pernah pesan'],
  file: ['File unduhan', 'Paket dan update yang tampil di member'],
};
const tgl = (d: string) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

export default async function Admin({ searchParams }: { searchParams: Promise<Q> }) {
  const { s, user } = await wajibAdmin();
  const { tab: t = 'ringkasan', q = '', status = '', tambah } = await searchParams;
  const tab = JUDUL[t] ? t : 'ringkasan';

  // shortcut: semua pesanan diambil sekaligus lalu difilter di server, cukup sampai ribuan pesanan
  const [{ data }, { data: files }] = await Promise.all([
    s.from('orders').select('*').order('created_at', { ascending: false }).limit(2000),
    s.from('unduhan').select('*').order('kategori').order('urutan').order('created_at', { ascending: false }),
  ]);
  const semua = (data ?? []) as Order[];
  const urutKat = (k: string) => KATEGORI.indexOf(k) + 1 || 99;
  files?.sort((x, y) => urutKat(x.kategori) - urutKat(y.kategori) || x.urutan - y.urutan);
  const cari = q.trim().toLowerCase();
  const cocok = (o: Order) => !cari || [o.nama, o.email, o.wa ?? ''].some((v) => v.toLowerCase().includes(cari));
  const orders = semua.filter((o) => cocok(o) && (!status || o.status === status));

  const bulan = new Date(); bulan.setDate(1); bulan.setHours(0, 0, 0, 0);
  const lunasBulanIni = semua.filter((o) => o.status === 'lunas' && new Date(o.paid_at ?? o.created_at) >= bulan);
  const menunggu = semua.filter((o) => o.status === 'menunggu');
  const pelanggan = Object.values(semua.reduce<Record<string, { nama: string; email: string; wa: string | null; n: number; total: number; akun: boolean; terakhir: string }>>((acc, o) => {
    const p = (acc[o.email.toLowerCase()] ??= { nama: o.nama, email: o.email, wa: o.wa, n: 0, total: 0, akun: false, terakhir: o.created_at });
    p.n++; if (o.status === 'lunas') p.total += o.harga; if (o.user_id) p.akun = true;
    return acc;
  }, {})).filter((p) => !cari || [p.nama, p.email, p.wa ?? ''].some((v) => v.toLowerCase().includes(cari)));

  const menu: Menu = [
    { href: '/admin', label: 'Ringkasan', Icon: LayoutDashboard, aktif: tab === 'ringkasan' },
    { href: '/admin?tab=pesanan', label: `Pesanan${menunggu.length ? ` (${menunggu.length})` : ''}`, Icon: ShoppingBag, aktif: tab === 'pesanan' },
    { href: '/admin?tab=pelanggan', label: 'Pelanggan', Icon: Users, aktif: tab === 'pelanggan' },
    { href: '/admin?tab=file', label: 'File unduhan', Icon: FolderDown, aktif: tab === 'file' },
    { href: '/akun', label: 'Lihat sebagai pelanggan', Icon: Eye },
  ];
  const tombolTambah = <a className="btn pri sm" href="/admin?tab=pesanan&tambah=1"><Plus {...IKON} aria-hidden />Tambah pesanan</a>;

  const Baris = ({ o }: { o: Order }) => (
    <div className="d-tr">
      <div><b>{o.nama}</b><small>{o.email}</small></div>
      <div className="hp-hide"><small>{o.wa || '-'}</small><small>{o.produk}</small></div>
      <div className="hp-hide"><b>{rupiah(o.harga)}</b><small>{tgl(o.created_at)}</small></div>
      <div><span className={`m-tag ${o.status}`}>{o.status === 'menunggu' ? 'Menunggu' : o.status === 'lunas' ? 'Lunas' : 'Batal'}</span></div>
      <div className="full-hp"><Aktifkan id={o.id} perlu={o.status !== 'lunas' || !o.user_id} /></div>
      <details className="full">
        <summary>Ubah status / catatan{o.catatan ? ' · ada catatan' : ''}</summary>
        <form action={simpanPesanan} className="m-form">
          <input type="hidden" name="id" value={o.id} />
          <div className="m-grid">
            <select className="m-in" name="status" defaultValue={o.status}>
              <option value="menunggu">Menunggu</option><option value="lunas">Lunas</option><option value="batal">Batal (cabut akses)</option>
            </select>
            <button className="btn out sm">Simpan</button>
          </div>
          <textarea className="m-in" name="catatan" defaultValue={o.catatan ?? ''} placeholder="Catatan" />
        </form>
      </details>
    </div>
  );
  const Tabel = ({ list, kosong }: { list: Order[]; kosong: string }) => (
    <div className="d-table">
      <div className="d-tr th"><div>Pembeli</div><div>WA · Produk</div><div>Harga · Tanggal</div><div>Status</div><div>Aksi</div></div>
      {list.map((o) => <Baris key={o.id} o={o} />)}
      {!list.length && <p className="d-empty">{kosong}</p>}
    </div>
  );

  return (
    <Shell menu={menu} judul={JUDUL[tab][0]} sub={JUDUL[tab][1]} email={user.email} aksi={tab === 'file' ? undefined : tombolTambah}>
      {tab === 'ringkasan' && (
        <>
          <div className="d-stats">
            <a className={`d-stat ${menunggu.length ? 'hot' : ''}`} href="/admin?tab=pesanan&status=menunggu" style={{ textDecoration: 'none' }}><Clock3 size={22} strokeWidth={1.75} aria-hidden /><span>Menunggu konfirmasi</span><b>{menunggu.length}</b><small>pesanan perlu dicek</small></a>
            <div className="d-stat"><CircleCheckBig size={22} strokeWidth={1.75} aria-hidden /><span>Lunas bulan ini</span><b>{lunasBulanIni.length}</b><small>{rupiah(lunasBulanIni.reduce((n, o) => n + o.harga, 0))}</small></div>
            <div className="d-stat"><UserRound size={22} strokeWidth={1.75} aria-hidden /><span>Total pelanggan</span><b>{pelanggan.length}</b><small>{pelanggan.filter((p) => p.akun).length} sudah punya akun</small></div>
          </div>
          <h2 style={{ fontSize: 18 }}>Perlu dicek</h2>
          <Tabel list={menunggu} kosong="Tidak ada pesanan menunggu. Aman!" />
          <h2 style={{ fontSize: 18 }}>Pesanan terbaru</h2>
          <Tabel list={semua.slice(0, 5)} kosong="Belum ada pesanan." />
        </>
      )}

      {(tab === 'pesanan' || tab === 'pelanggan') && (
        <form className="d-bar" action="/admin">
          <input type="hidden" name="tab" value={tab} />
          {status && <input type="hidden" name="status" value={status} />}
          <input className="m-in" name="q" defaultValue={q} placeholder="Cari nama, email, atau WA" />
          <button className="btn out sm">Cari</button>
        </form>
      )}

      {tab === 'pesanan' && (
        <>
          <div className="d-chips">
            {[['', 'Semua'], ['menunggu', 'Menunggu'], ['lunas', 'Lunas'], ['batal', 'Batal']].map(([v, l]) => (
              <a key={v} className={`d-chip ${status === v ? 'on' : ''}`} href={`/admin?tab=pesanan${v ? `&status=${v}` : ''}${q ? `&q=${encodeURIComponent(q)}` : ''}`}>{l}</a>
            ))}
          </div>
          <Tabel list={orders} kosong={cari || status ? 'Tidak ada pesanan yang cocok.' : 'Belum ada pesanan. Klik "Tambah pesanan" setelah ada yang beli di WA.'} />
        </>
      )}

      {tab === 'pelanggan' && (
        <div className="d-table">
          <div className="d-tr c3 th"><div>Pelanggan</div><div>Pesanan</div><div>Akun</div></div>
          {pelanggan.map((p) => (
            <div key={p.email} className="d-tr c3">
              <div><b>{p.nama}</b><small>{p.email}{p.wa && ` · ${p.wa}`}</small></div>
              <div className="hp-hide"><b>{rupiah(p.total)}</b><small>{p.n} pesanan · terakhir {tgl(p.terakhir)}</small></div>
              <div>{p.akun ? <span className="m-tag lunas">Punya akun</span> : <span className="m-tag abu">Belum ada akun</span>}</div>
            </div>
          ))}
          {!pelanggan.length && <p className="d-empty">Belum ada pelanggan.</p>}
        </div>
      )}

      {tab === 'file' && (
        <div className="d-two">
          <section className="m-card"><h2>Unggah file</h2><Upload /></section>
          <section className="m-card">
            <h2>Tampil di member ({files?.length ?? 0})</h2>
            <p className="m-muted" style={{ marginBottom: 12 }}>Dikelompokkan per kategori. Angka urutan kecil tampil duluan. File terbaru di tiap kategori ditandai &quot;Terbaru&quot;.</p>
            <ul className="m-list">
              {files?.map((f) => (
                <li key={f.id} className="m-item" style={{ display: 'block' }}>
                  <div className="m-row" style={{ justifyContent: 'space-between' }}>
                    <div><span className="m-tag abu">{f.kategori}</span> <b>{f.judul}</b> {f.versi && <span className="m-tag lunas">{f.versi}</span>}<p className="m-muted">{tgl(f.created_at)}{f.catatan && ` · ${f.catatan}`}</p></div>
                    <a className="btn out sm" href={`/unduh?id=${f.id}`}>Tes unduh</a>
                  </div>
                  <details style={{ marginTop: 8 }}>
                    <summary className="m-muted" style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--pri)' }}>Edit / hapus</summary>
                    <form action={simpanFile} className="m-form" style={{ marginTop: 10 }}>
                      <input type="hidden" name="id" value={f.id} />
                      <label>Judul<input className="m-in" name="judul" defaultValue={f.judul} required /></label>
                      <div className="m-grid">
                        <label>Kategori<input className="m-in" name="kategori" list="kat" defaultValue={f.kategori} /></label>
                        <label>Versi<input className="m-in" name="versi" defaultValue={f.versi ?? ''} /></label>
                        <label>Urutan<input className="m-in" name="urutan" type="number" defaultValue={f.urutan} /></label>
                      </div>
                      <label>Catatan<input className="m-in" name="catatan" defaultValue={f.catatan ?? ''} /></label>
                      <button className="btn out sm">Simpan</button>
                    </form>
                    <form action={hapusFile} className="m-row" style={{ marginTop: 10 }}>
                      <input type="hidden" name="id" value={f.id} />
                      <label className="m-muted"><input type="checkbox" required /> Ya, hapus file ini dari member</label>
                      <button className="btn sm" style={{ background: '#fdecea', color: '#b42318', borderColor: '#f3b8b0' }}>Hapus</button>
                    </form>
                  </details>
                </li>
              ))}
              {!files?.length && <p className="m-muted">Belum ada file.</p>}
            </ul>
            <datalist id="kat">{KATEGORI.map((k) => <option key={k} value={k} />)}</datalist>
          </section>
        </div>
      )}

      {tambah && (
        <div className="d-drawer">
          <a href={`/admin?tab=${tab}`} style={{ flex: 1 }} aria-label="Tutup" />
          <section>
            <header><h2>Tambah pesanan</h2><a className="d-x" href={`/admin?tab=${tab}`} aria-label="Tutup"><X {...IKON} aria-hidden /></a></header>
            <form action={tambahPesanan} className="m-form">
              <label>Nama<input className="m-in" name="nama" required autoFocus /></label>
              <label>Nomor WA<input className="m-in" name="wa" inputMode="tel" placeholder="0856…" /></label>
              <label>Email<input className="m-in" name="email" type="email" required /></label>
              <div className="m-grid">
                <label>Produk<input className="m-in" name="produk" defaultValue="Fakta Studio V2" /></label>
                <label>Harga (Rp)<input className="m-in" name="harga" type="number" min={0} defaultValue={PRICE} /></label>
              </div>
              <label>Catatan<input className="m-in" name="catatan" placeholder="misal: transfer BCA a.n. …" /></label>
              <button className="btn pri">Simpan pesanan</button>
              <p className="m-muted">Status awal: menunggu. Setelah transfer dicek, klik &quot;Lunas &amp; aktifkan&quot; di daftar pesanan.</p>
            </form>
          </section>
        </div>
      )}
    </Shell>
  );
}
