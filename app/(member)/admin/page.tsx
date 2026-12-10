import { wajibAdmin } from '../sb';
import { keluar, simpanPesanan, tambahPesanan } from '../aksi';
import { Aktifkan, Upload } from './Klien';
import { PRICE, rupiah } from '../../config';

type Q = { tab?: string; q?: string; status?: string };
const TABS = [['pesanan', 'Pesanan'], ['pelanggan', 'Pelanggan'], ['file', 'File unduhan']];

export default async function Admin({ searchParams }: { searchParams: Promise<Q> }) {
  const { s } = await wajibAdmin();
  const { tab = 'pesanan', q = '', status = '' } = await searchParams;
  const cari = q.replace(/[,()%]/g, ' ').trim(); // aman untuk filter .or()

  let query = s.from('orders').select('*').order('created_at', { ascending: false }).limit(300);
  if (cari) query = query.or(`nama.ilike.%${cari}%,email.ilike.%${cari}%,wa.ilike.%${cari}%`);
  if (status && tab === 'pesanan') query = query.eq('status', status);
  const [{ data: orders }, { data: files }] = await Promise.all([query, s.from('unduhan').select('*').order('created_at', { ascending: false })]);

  const menunggu = orders?.filter((o) => o.status === 'menunggu').length ?? 0;

  return (
    <>
      <section className="m-card m-hero">
        <h2>Panel admin</h2>
        <p>{menunggu} pesanan menunggu konfirmasi.</p>
        <div className="m-row" style={{ marginTop: 14 }}>
          {TABS.map(([k, l]) => <a key={k} className={`btn sm ${tab === k ? 'lime' : 'out'}`} href={`/admin?tab=${k}`}>{l}</a>)}
          <form action={keluar}><button className="btn out sm">Keluar</button></form>
        </div>
      </section>

      {tab !== 'file' && (
        <form className="m-card m-row" action="/admin">
          <input type="hidden" name="tab" value={tab} />
          <input className="m-in" style={{ flex: 1, minWidth: 180 }} name="q" defaultValue={q} placeholder="Cari nama, email, atau WA" />
          {tab === 'pesanan' && (
            <select className="m-in" style={{ width: 'auto' }} name="status" defaultValue={status}>
              <option value="">Semua status</option><option value="menunggu">Menunggu</option><option value="lunas">Lunas</option><option value="batal">Batal</option>
            </select>
          )}
          <button className="btn pri sm">Cari</button>
        </form>
      )}

      {tab === 'pesanan' && (
        <>
          <details className="m-card">
            <summary>+ Tambah pesanan manual</summary>
            <form action={tambahPesanan} className="m-form" style={{ marginTop: 14 }}>
              <div className="m-grid">
                <label>Nama<input className="m-in" name="nama" required /></label>
                <label>Nomor WA<input className="m-in" name="wa" inputMode="tel" placeholder="0856…" /></label>
                <label>Email<input className="m-in" name="email" type="email" required /></label>
                <label>Produk<input className="m-in" name="produk" defaultValue="Fakta Studio V2" /></label>
                <label>Harga (Rp)<input className="m-in" name="harga" type="number" min={0} defaultValue={PRICE} /></label>
              </div>
              <label>Catatan<input className="m-in" name="catatan" placeholder="misal: transfer BCA a.n. …" /></label>
              <button className="btn pri">Simpan pesanan</button>
              <span className="m-muted">Status awal: menunggu. Setelah transfer dicek, klik "Lunas &amp; aktifkan".</span>
            </form>
          </details>

          <section className="m-card">
            <h2>Pesanan ({orders?.length ?? 0})</h2>
            <ul className="m-list">
              {orders?.map((o) => (
                <li key={o.id} className="m-item" style={{ display: 'block' }}>
                  <div className="m-row" style={{ justifyContent: 'space-between' }}>
                    <div><b>{o.nama}</b> <span className={`m-tag ${o.status}`}>{o.status}</span>
                      <p className="m-muted">{o.email}{o.wa && ` · ${o.wa}`} · {o.produk} · {rupiah(o.harga)} · {new Date(o.created_at).toLocaleDateString('id-ID')}</p>
                    </div>
                    <Aktifkan id={o.id} perlu={o.status !== 'lunas' || !o.user_id} />
                  </div>
                  <details style={{ marginTop: 8 }}>
                    <summary className="m-muted">Ubah status / catatan</summary>
                    <form action={simpanPesanan} className="m-form" style={{ marginTop: 8 }}>
                      <input type="hidden" name="id" value={o.id} />
                      <select className="m-in" name="status" defaultValue={o.status}>
                        <option value="menunggu">Menunggu</option><option value="lunas">Lunas</option><option value="batal">Batal (cabut akses)</option>
                      </select>
                      <textarea className="m-in" name="catatan" defaultValue={o.catatan ?? ''} placeholder="Catatan" />
                      <button className="btn out sm">Simpan</button>
                    </form>
                  </details>
                </li>
              ))}
              {!orders?.length && <p className="m-muted">Belum ada pesanan.</p>}
            </ul>
          </section>
        </>
      )}

      {tab === 'pelanggan' && (
        <section className="m-card">
          <h2>Pelanggan</h2>
          <ul className="m-list">
            {Object.values(
              (orders ?? []).reduce<Record<string, { nama: string; email: string; wa: string | null; n: number; total: number; akun: boolean }>>((acc, o) => {
                const k = o.email.toLowerCase();
                const p = (acc[k] ??= { nama: o.nama, email: o.email, wa: o.wa, n: 0, total: 0, akun: false });
                p.n++; if (o.status === 'lunas') p.total += o.harga; if (o.user_id) p.akun = true;
                return acc;
              }, {}),
            ).map((p) => (
              <li key={p.email} className="m-item">
                <div><b>{p.nama}</b><p className="m-muted">{p.email}{p.wa && ` · ${p.wa}`}</p></div>
                <div className="m-row"><span className="m-tag">{p.n} pesanan · {rupiah(p.total)}</span>{p.akun ? <span className="m-tag lunas">punya akun</span> : <span className="m-tag">belum ada akun</span>}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === 'file' && (
        <>
          <section className="m-card"><h2>Unggah paket / update</h2><Upload /></section>
          <section className="m-card">
            <h2>File yang tampil di member</h2>
            <ul className="m-list">
              {files?.map((f) => (
                <li key={f.id} className="m-item">
                  <div><b>{f.judul}</b> {f.versi && <span className="m-tag">{f.versi}</span>}<p className="m-muted">{f.path}</p></div>
                  <a className="btn out sm" href={`/unduh?id=${f.id}`}>Tes unduh</a>
                </li>
              ))}
              {!files?.length && <p className="m-muted">Belum ada file.</p>}
            </ul>
          </section>
        </>
      )}
    </>
  );
}
