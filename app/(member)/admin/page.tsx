import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ambilProfil, sesi } from '../sb';
import { hapusFile, simpanFile, simpanPesanan, tambahPesanan } from '../aksi';
import { Aktifkan, Upload, GantiFile } from './Klien';
import { KelolaMetode } from './Metode';
import { KelolaAddon, type Addon } from './Addon';
import type { Metode } from '../metode';
import { KATEGORI } from '../kategori';
import { Shell, IKON, type Menu } from '../Shell';
import { Laci } from '../Laci';
import { ChevronRight, CircleCheckBig, Clock3, CreditCard, Eye, FolderDown, LayoutDashboard, MessageCircle, Plus, ShoppingBag, UserRound, Users, X, Paperclip, Sparkles } from 'lucide-react';
import { PRICE, rupiah } from '../../config';

type Q = { tab?: string; q?: string; status?: string; tambah?: string; id?: string; email?: string; metode?: string };
type Order = { id: number; user_id: string | null; nama: string; wa: string | null; email: string; produk: string; harga: number; status: string; catatan: string | null; paid_at: string | null; created_at: string;
  sumber: string; metode: { nama: string; jenis: string; nomor?: string | null; atas_nama?: string | null } | null; bukti_path: string | null; dilaporkan_at: string | null; batas_bayar?: string | null; addons?: { nama: string; harga: number }[] | null };

const JUDUL: Record<string, [string, string]> = {
  ringkasan: ['Ringkasan', 'Kondisi penjualan hari ini'],
  pesanan: ['Pesanan', 'Cek transfer, lalu aktifkan akses pembeli'],
  pelanggan: ['Pelanggan', 'Semua orang yang pernah pesan'],
  file: ['File unduhan', 'Paket dan update yang tampil di member'],
  metode: ['Metode bayar', 'Pilihan pembayaran yang tampil di halaman checkout'],
  addon: ['Add-Ons', 'Produk tambahan opsional di halaman checkout'],
};
// Semua waktu ditampilkan dalam WIB (server Vercel berjalan di UTC).
const tgl = (d: string) => new Date(d).toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'short', year: 'numeric' });
const jam = (d: string) => new Date(d).toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }) + ' WIB';
const wib = (d: string) => `${tgl(d)}, ${jam(d)}`;
const durasi = (ms: number) => { const m = Math.round(Math.abs(ms) / 60e3); return m < 60 ? `${m} menit` : m < 1440 ? `${Math.floor(m / 60)} jam ${m % 60} menit` : `${Math.floor(m / 1440)} hari`; };

export default async function Admin({ searchParams }: { searchParams: Promise<Q> }) {
  const { s, user } = await sesi();
  const { tab: t = 'ringkasan', q = '', status = '', tambah, id: detailId, email: detailEmail, metode: metodeBaru } = await searchParams;
  const tab = JUDUL[t] ? t : 'ringkasan';

  // Profil + data diambil paralel (satu putaran ke database). RLS tetap menyaring: non-admin dapat data kosong lalu dialihkan.
  // shortcut: semua pesanan diambil sekaligus lalu difilter di server, cukup sampai ribuan pesanan
  const [profil, { data }, { data: files }, { data: metodeData }, { data: addonData }] = await Promise.all([
    ambilProfil(s, user.id),
    s.from('orders').select('*').order('created_at', { ascending: false }).limit(2000),
    s.from('unduhan').select('*').order('kategori').order('urutan').order('created_at', { ascending: false }),
    s.from('metode_bayar').select('*').order('urutan').order('id'),
    s.from('addons').select('*').order('urutan').order('id'),
  ]);
  const addonList = (addonData ?? []) as Addon[];
  const metodeList = (metodeData ?? []) as (Metode & { aktif: boolean; urutan: number })[];
  if (profil?.role !== 'admin') redirect('/akun');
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

  // Link bukti transfer (privat) hanya dibuat untuk pesanan yang sedang dibuka, berlaku 10 menit.
  const pathBukti = detailId ? semua.find((x) => String(x.id) === detailId)?.bukti_path : null;
  const bukti = pathBukti ? (await s.storage.from('bukti').createSignedUrl(pathBukti, 600)).data?.signedUrl : null;

  const menu: Menu = [
    { href: '/admin', label: 'Ringkasan', Icon: LayoutDashboard, aktif: tab === 'ringkasan' },
    { href: '/admin?tab=pesanan', label: `Pesanan${menunggu.length ? ` (${menunggu.length})` : ''}`, Icon: ShoppingBag, aktif: tab === 'pesanan' },
    { href: '/admin?tab=pelanggan', label: 'Pelanggan', Icon: Users, aktif: tab === 'pelanggan' },
    { href: '/admin?tab=file', label: 'File unduhan', Icon: FolderDown, aktif: tab === 'file' },
    { href: '/admin?tab=metode', label: 'Metode bayar', Icon: CreditCard, aktif: tab === 'metode' },
    { href: '/admin?tab=addon', label: 'Add-Ons', Icon: Sparkles, aktif: tab === 'addon' },
    { href: '/akun', label: 'Lihat sebagai pelanggan', Icon: Eye },
  ];
  const tombolTambah = <Link className="btn pri sm" href="/admin?tab=pesanan&tambah=1"><Plus {...IKON} aria-hidden />Tambah pesanan</Link>;
  const dasar = `/admin?tab=${tab}${status ? `&status=${status}` : ''}${q ? `&q=${encodeURIComponent(q)}` : ''}`;
  const keDetail = (o: Order) => `${dasar}&id=${o.id}`;
  const waLink = (wa: string | null) => wa ? `https://wa.me/${wa.replace(/\D/g, '').replace(/^0/, '62')}` : null;
  const label = (st: string) => (st === 'menunggu' ? 'Menunggu' : st === 'lunas' ? 'Lunas' : 'Batal');

  const Baris = ({ o }: { o: Order }) => (
    <div className="d-tr">
      <Link className="d-link" href={keDetail(o)} scroll={false}><b>{o.nama}</b><small>FS-{o.id} · {o.email}</small></Link>
      <div className="hp-hide"><small>{o.wa || '-'}</small><small>{o.produk}{o.addons?.length ? ` + ${o.addons.length} add-on` : ''}{o.metode?.nama ? ` · ${o.metode.nama}` : ''}</small></div>
      <div className="hp-hide"><b>{rupiah(o.harga)}</b><small>{tgl(o.created_at)} · {jam(o.created_at)}</small></div>
      <div><span className={`m-tag ${o.status}`}>{label(o.status)}</span>{o.status === 'menunggu' && o.dilaporkan_at && <small className="d-cek">Perlu dicek{o.bukti_path ? ' · ada bukti' : ''}</small>}{o.status === 'menunggu' && !o.dilaporkan_at && o.batas_bayar && new Date(o.batas_bayar).getTime() < Date.now() && <small className="d-lapor" style={{ color: '#b42318' }}>Lewat batas bayar</small>}</div>
      <div className="full-hp"><Aktifkan id={o.id} perlu={o.status !== 'lunas' || !o.user_id} /></div>
      <Link className="full d-more" href={keDetail(o)} scroll={false}>Lihat detail{o.catatan ? ' · ada catatan' : ''}<ChevronRight size={15} strokeWidth={2} aria-hidden /></Link>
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
    <Shell menu={menu} judul={JUDUL[tab][0]} sub={JUDUL[tab][1]} email={user.email} aksi={tab === 'file' ? undefined : tab === 'metode' ? <Link className="btn pri sm" href="/admin?tab=metode&metode=baru" scroll={false}><Plus {...IKON} aria-hidden />Tambah metode</Link> : tab === 'addon' ? <Link className="btn pri sm" href="/admin?tab=addon&metode=baru" scroll={false}><Plus {...IKON} aria-hidden />Tambah Add-On</Link> : tombolTambah}>
      {!process.env.RESEND_API_KEY && (tab === 'ringkasan' || tab === 'pesanan') && (
        <p className="m-err" style={{ fontWeight: 500 }}><b>Email otomatis belum aktif.</b> Tambahkan RESEND_API_KEY (sama dengan password SMTP Resend di Supabase) di Vercel → Settings → Environment Variables, lalu Redeploy. Sampai itu, kirim akses lewat WA.</p>
      )}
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
              <Link key={v} className={`d-chip ${status === v ? 'on' : ''}`} href={`/admin?tab=pesanan${v ? `&status=${v}` : ''}${q ? `&q=${encodeURIComponent(q)}` : ''}`}>{l}</Link>
            ))}
          </div>
          <Tabel list={orders} kosong={cari || status ? 'Tidak ada pesanan yang cocok.' : 'Belum ada pesanan. Pesanan dari halaman checkout masuk ke sini otomatis.'} />
        </>
      )}

      {tab === 'pelanggan' && (
        <div className="d-table">
          <div className="d-tr c3 th"><div>Pelanggan</div><div>Pesanan</div><div>Akun</div></div>
          {pelanggan.map((p) => (
            <div key={p.email} className="d-tr c3">
              <Link className="d-link" href={`${dasar}&email=${encodeURIComponent(p.email)}`} scroll={false}><b>{p.nama}</b><small>{p.email}{p.wa && ` · ${p.wa}`}</small></Link>
              <div className="hp-hide"><b>{rupiah(p.total)}</b><small>{p.n} pesanan · terakhir {tgl(p.terakhir)}</small></div>
              <div>{p.akun ? <span className="m-tag lunas">Punya akun</span> : <span className="m-tag abu">Belum ada akun</span>}</div>
            </div>
          ))}
          {!pelanggan.length && <p className="d-empty">Belum ada pelanggan.</p>}
        </div>
      )}

      {tab === 'metode' && <KelolaMetode list={metodeList} bukaBaru={metodeBaru === 'baru'} />}
      {tab === 'addon' && <KelolaAddon list={addonList} bukaBaru={metodeBaru === 'baru'} />}

      {tab === 'file' && (
        <>
          <details className="m-card f-top">
            <summary>
              <span><b>Tambah file baru</b><small>Skill, panduan, prompt, atau paket lengkap untuk pembeli.</small></span>
              <span className="btn pri sm f-buka">+ Tambah file</span>
              <span className="btn out sm f-tutup">Tutup</span>
            </summary>
            <div className="f-form"><Upload /></div>
          </details>
          <section className="m-card" style={{ marginTop: 16 }}>
            <h2>Tampil di member ({files?.length ?? 0})</h2>
            <p className="m-muted" style={{ marginBottom: 12 }}>Dikelompokkan per kategori. Angka urutan kecil tampil duluan. File terbaru di tiap kategori ditandai &quot;Terbaru&quot;.</p>
            <ul className="m-list f-grid">
              {files?.map((f) => (
                <li key={f.id} className="m-item" style={{ display: 'block' }}>
                  <div className="m-row" style={{ justifyContent: 'space-between' }}>
                    <div><span className="m-tag abu">{f.kategori}</span> <b>{f.judul}</b> {f.versi && <span className="m-tag lunas">{f.versi}</span>}<p className="m-muted">{tgl(f.created_at)}{f.catatan && ` · ${f.catatan}`}</p></div>
                    <a className="btn out sm" href={`/unduh?id=${f.id}`}>Tes unduh</a>
                  </div>
                  <details style={{ marginTop: 8 }}>
                    <summary className="m-muted" style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--pri)' }}>Edit / hapus</summary>
                    <GantiFile id={f.id} pathLama={f.path} versi={f.versi ?? ''} />
                    <form action={simpanFile} className="m-form" style={{ marginTop: 10 }}>
                      <input type="hidden" name="id" value={f.id} />
                      <label>Judul<input className="m-in" name="judul" defaultValue={f.judul} required /></label>
                      <div className="m-grid">
                        <label>Kategori<input className="m-in" name="kategori" list="kat" defaultValue={f.kategori} /></label>
                        <label>Versi<input className="m-in" name="versi" defaultValue={f.versi ?? ''} /></label>
                        <label>Urutan<input className="m-in" name="urutan" type="number" defaultValue={f.urutan} /></label>
                      </div>
                      <label>Catatan<input className="m-in" name="catatan" defaultValue={f.catatan ?? ''} /></label>
                      <label>Deskripsi (tampil di detail pembeli)<textarea className="m-in" name="deskripsi" defaultValue={f.deskripsi ?? ''} /></label>
                      <label>Isinya (satu poin per baris)<textarea className="m-in" name="isi" defaultValue={f.isi ?? ''} /></label>
                      <label>Cara pakai (satu langkah per baris)<textarea className="m-in" name="cara" defaultValue={f.cara ?? ''} /></label>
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
        </>
      )}

      {detailId && (() => {
        const o = semua.find((x) => String(x.id) === detailId);
        if (!o) return null;
        const lain = semua.filter((x) => x.id !== o.id && x.email.toLowerCase() === o.email.toLowerCase());
        const wa = waLink(o.wa);
        return (
          <Laci tutup={dasar} judul="Detail pesanan">
            {o.harga - (o.addons ?? []).reduce((n, x) => n + x.harga, 0) !== PRICE && o.sumber === 'checkout' && <p className="m-err">Harga pesanan ini beda dari harga sekarang ({rupiah(PRICE)}). Cek nominal transfer dengan teliti.</p>}
            {(() => {
              const sekarang = Date.now();
              const lewat = o.status === 'menunggu' && o.batas_bayar && new Date(o.batas_bayar).getTime() < sekarang;
              const langkah: [string, string | null, string][] = [
                ['Pesanan dibuat', o.created_at, o.sumber === 'checkout' ? 'Lewat checkout web' : 'Ditambah manual'],
                ['Lapor sudah bayar', o.dilaporkan_at, o.bukti_path ? 'Dengan bukti transfer' : 'Tanpa bukti'],
                ['Lunas', o.paid_at, 'Pembayaran dikonfirmasi'],
                ['Akses member aktif', o.user_id ? o.paid_at : null, 'Akun bisa masuk /masuk'],
              ];
              const m = o.metode;
              return (
                <>
                  <div className="o-hero">
                    <div className="m-row" style={{ justifyContent: 'space-between' }}>
                      <span className="o-kode">FS-{o.id}</span>
                      <span className="m-row" style={{ gap: 6 }}>
                        {o.status === 'menunggu' && o.dilaporkan_at && <span className="m-tag o-cek">Perlu dicek</span>}
                        {lewat && <span className="m-tag batal">Lewat batas</span>}
                        <span className={`m-tag ${o.status}`}>{label(o.status)}</span>
                      </span>
                    </div>
                    <b className="o-nom">{rupiah(o.harga)}</b>
                    <p className="o-meta">{o.produk} · dipesan {wib(o.created_at)}</p>
                    {o.status === 'menunggu' && o.batas_bayar && (
                      <p className={`o-batas${lewat ? ' habis' : ''}`}><Clock3 size={15} strokeWidth={2} aria-hidden />{lewat ? `Lewat batas ${durasi(sekarang - new Date(o.batas_bayar).getTime())} lalu` : `Sisa ${durasi(new Date(o.batas_bayar).getTime() - sekarang)}`} · batas {wib(o.batas_bayar)}</p>
                    )}
                  </div>

                  <div>
                    <h3 className="d-sub">Riwayat</h3>
                    <ol className="o-tl">
                      {langkah.map(([j, w, k]) => (
                        <li key={j} className={w ? 'ok' : ''}><span className="o-dot" /><div><b>{j}</b><small>{w ? `${wib(w)} · ${k}` : 'Belum'}</small></div></li>
                      ))}
                      {o.status === 'batal' && <li className="ok batal"><span className="o-dot" /><div><b>Dibatalkan</b><small>Akses dicabut</small></div></li>}
                    </ol>
                  </div>

                  <div>
                    <h3 className="d-sub">Pembeli</h3>
                    <div className="d-dl">
                      <p><span>Nama</span><b>{o.nama}</b></p>
                      <p><span>Email</span><span className="c-wrap-txt">{o.email}</span></p>
                      <p><span>WhatsApp</span>{o.wa || '-'}</p>
                      <p><span>Akun member</span>{o.user_id ? 'Sudah dibuat' : 'Belum'}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="d-sub">Pembayaran</h3>
                    <div className="d-dl">
                      <p><span>Metode</span><b>{m?.nama ?? '-'}</b></p>
                      {m?.nomor && <p><span>Tujuan</span>{m.nomor}</p>}
                      {m?.atas_nama && <p><span>Atas nama</span>{m.atas_nama}</p>}
                      {!!o.addons?.length && <>
                        <p><span>{o.produk}</span>{rupiah(o.harga - o.addons.reduce((n, x) => n + x.harga, 0))}</p>
                        {o.addons.map((x) => <p key={x.nama}><span>+ {x.nama}</span>{rupiah(x.harga)}</p>)}
                      </>}
                      <p><span>{o.addons?.length ? 'Total' : 'Nominal'}</span><b>{rupiah(o.harga)}</b></p>
                      <p><span>Batas bayar</span>{o.batas_bayar ? wib(o.batas_bayar) : '-'}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="d-sub">Bukti transfer</h3>
                    {bukti ? (
                      /\.pdf$/i.test(o.bukti_path ?? '')
                        ? <a className="btn out sm" href={bukti} target="_blank" rel="noopener"><Paperclip size={15} strokeWidth={2} aria-hidden />Buka bukti (PDF)</a>
                        : <a className="o-bukti" href={bukti} target="_blank" rel="noopener" title="Buka ukuran penuh"><img src={bukti} alt={`Bukti transfer FS-${o.id}`} /><span>Klik untuk perbesar</span></a>
                    ) : <p className="m-muted">{o.dilaporkan_at ? 'Pembeli lapor tanpa unggah bukti. Cek mutasi rekening.' : 'Belum ada.'}</p>}
                  </div>
                </>
              );
            })()}
            <div className="m-row">
              <Aktifkan id={o.id} perlu={o.status !== 'lunas' || !o.user_id} />
              {wa && <a className="btn out sm" href={wa} target="_blank" rel="noopener"><MessageCircle size={16} strokeWidth={2} aria-hidden />Chat WA</a>}
            </div>
            <form action={simpanPesanan} className="m-form d-box">
              <input type="hidden" name="id" value={o.id} />
              <label>Status<select className="m-in" name="status" defaultValue={o.status}>
                <option value="menunggu">Menunggu</option><option value="lunas">Lunas</option><option value="batal">Batal (cabut akses)</option>
              </select></label>
              <label>Catatan internal<textarea className="m-in" name="catatan" defaultValue={o.catatan ?? ''} placeholder="misal: transfer BCA a.n. …" /></label>
              <button className="btn out sm">Simpan status &amp; catatan</button>
            </form>
            {!!lain.length && (
              <div><h3 className="d-sub">Pesanan lain dari pembeli ini</h3>
                <ul className="m-list">{lain.map((x) => <li key={x.id} className="m-item"><Link href={keDetail(x)} scroll={false}><b>{x.produk}</b><p className="m-muted">FS-{x.id} · {rupiah(x.harga)} · {wib(x.created_at)}</p></Link><span className={`m-tag ${x.status}`}>{label(x.status)}</span></li>)}</ul>
              </div>
            )}
          </Laci>
        );
      })()}

      {detailEmail && (() => {
        const list = semua.filter((x) => x.email.toLowerCase() === detailEmail.toLowerCase());
        if (!list.length) return null;
        const p = list[0]; const wa = waLink(p.wa);
        const total = list.filter((x) => x.status === 'lunas').reduce((n, x) => n + x.harga, 0);
        return (
          <Laci tutup={dasar} judul="Detail pelanggan">
            <div className="d-dl">
              <p><span>Nama</span><b>{p.nama}</b></p>
              <p><span>Email</span>{p.email}</p>
              <p><span>WhatsApp</span>{p.wa || '-'}</p>
              <p><span>Total belanja</span><b>{rupiah(total)}</b></p>
              <p><span>Akun member</span>{list.some((x) => x.user_id) ? 'Sudah dibuat' : 'Belum'}</p>
            </div>
            {wa && <a className="btn out sm" href={wa} target="_blank" rel="noopener" style={{ justifySelf: 'start' }}><MessageCircle size={16} strokeWidth={2} aria-hidden />Chat WA</a>}
            <div><h3 className="d-sub">Riwayat pesanan ({list.length})</h3>
              <ul className="m-list">{list.map((x) => <li key={x.id} className="m-item"><Link href={`/admin?tab=pesanan&id=${x.id}`} scroll={false}><b>{x.produk}</b><p className="m-muted">{rupiah(x.harga)} · {tgl(x.created_at)}</p></Link><span className={`m-tag ${x.status}`}>{label(x.status)}</span></li>)}</ul>
            </div>
          </Laci>
        );
      })()}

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
