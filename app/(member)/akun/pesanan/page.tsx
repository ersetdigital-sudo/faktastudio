import { muatAkun, AkunShell } from '../data';
import { rupiah } from '../../../config';

const STATUS: Record<string, string> = { menunggu: 'Menunggu pembayaran', lunas: 'Lunas', batal: 'Batal' };

export default async function Pesanan() {
  const ctx = await muatAkun();
  const { daftar } = ctx;
  return (
    <AkunShell href="/akun/pesanan" ctx={ctx} judul="Pesanan" sub="Riwayat pembelian di akun ini">
      <section className="m-card" id="pesanan">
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
    </AkunShell>
  );
}
