import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sb } from '../../../(member)/sb';
import Crumb from '../../Crumb';
import '../../../(member)/member.css';
import { LABEL_NOMOR } from '../../../(member)/metode';
import { Lapor, Salin, Timer } from './Klien';
import { BATAS_BAYAR_JAM, WA_NUMBER, rupiah } from '../../../config';
import { CircleCheckBig, Clock3, LockKeyhole, MessageCircle, UserRoundCheck, XCircle } from 'lucide-react';

export const metadata: Metadata = { title: 'Pembayaran', referrer: 'origin', robots: { index: false, follow: false } };

type P = { id: number; nama: string; email: string; wa: string | null; produk: string; harga: number; status: string; ada_bukti: boolean; dilaporkan_at: string | null; created_at: string; batas_bayar?: string | null; addons?: { nama: string; harga: number }[] | null;
  metode: { jenis: string; nama: string; nomor: string | null; atas_nama: string | null; petunjuk: string | null; gambar_url: string | null } | null };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export default async function Bayar({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!UUID.test(token)) notFound();
  const { data } = await (await sb()).rpc('lihat_pesanan_v2', { p_token: token }).maybeSingle<P>();
  if (!data) notFound();
  const o = data, m = o.metode;
  const kode = `FS-${o.id}`;
  const batas = o.batas_bayar ?? new Date(new Date(o.created_at).getTime() + BATAS_BAYAR_JAM * 3600e3).toISOString();
  const habis = o.status === 'menunggu' && new Date(batas).getTime() <= Date.now();
  const status = habis ? 'kedaluwarsa' : o.status;
  const waKonfirmasi = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo kak, saya sudah bayar pesanan ${kode} (${o.produk}, ${rupiah(o.harga)}) atas nama ${o.nama}, email ${o.email}.`)}`;

  return (
    <main id="isi" className="c-page">
      <section className="wrap s-hero c-hero">
        <Crumb items={[['Beranda', '/'], ['Checkout', '/checkout'], ['Pembayaran', `/bayar/${token}`]]} />
        <h1>Pembayaran</h1>
        <p className="lead">Pesanan {kode} · {o.produk}</p>
      </section>
      <section className="wrap s-sec">
      <div className={status === 'menunggu' ? 'c-grid' : 'c-narrow c-center'}>

      {o.status === 'lunas' && (
        <section className="m-card c-state ok">
          <CircleCheckBig size={36} strokeWidth={1.75} aria-hidden />
          <h2>Pembayaran sudah diterima</h2>
          <p className="m-muted">Data masuk member sudah dikirim ke email {o.email} (cek juga folder spam). Belum masuk? Hubungi kami via WhatsApp.</p>
          <a className="btn pri" href="/masuk">Masuk member</a>
        </section>
      )}

      {status === 'kedaluwarsa' && (
        <section className="m-card c-state">
          <Clock3 size={36} strokeWidth={1.75} aria-hidden />
          <h2>Waktu pembayaran habis</h2>
          <p className="m-muted">Pesanan {kode} lewat batas bayar {BATAS_BAYAR_JAM} jam. Kalau mau beli, buat pesanan baru ya. Sudah terlanjur transfer? Kabari kami lewat WhatsApp, nanti dicek manual.</p>
          <div className="m-row" style={{ justifyContent: 'center' }}><a className="btn out" href={waKonfirmasi} rel="noopener">Sudah transfer? Chat WA</a><a className="btn pri" href="/checkout">Buat pesanan baru</a></div>
        </section>
      )}

      {o.status === 'batal' && (
        <section className="m-card c-state">
          <XCircle size={36} strokeWidth={1.75} aria-hidden />
          <h2>Pesanan dibatalkan</h2>
          <p className="m-muted">Kalau ini keliru atau kamu sudah terlanjur bayar, hubungi kami lewat WhatsApp.</p>
          <div className="m-row" style={{ justifyContent: 'center' }}><a className="btn out" href={waKonfirmasi} rel="noopener">Chat WhatsApp</a><a className="btn pri" href="/checkout">Pesan lagi</a></div>
        </section>
      )}

      {status === 'menunggu' && (
        <>
        <div className="c-col">
          {!o.dilaporkan_at && <Timer batas={batas} totalJam={BATAS_BAYAR_JAM} />}
          <section className="m-card">
            <div className="c-head"><span className="m-tag"><Clock3 size={13} strokeWidth={2.2} aria-hidden /> {o.dilaporkan_at ? 'Sedang dicek' : 'Menunggu pembayaran'}</span><small className="m-muted">Pesanan {kode}</small></div>
            <p className="m-muted" style={{ marginTop: 14 }}>Total yang dibayar</p>
            <div className="c-big"><b>{rupiah(o.harga)}</b><Salin teks={String(o.harga)} label="Salin nominal" /></div>
            <p className="m-muted">Transfer persis sesuai nominal supaya cepat dicek. {o.produk}, atas nama {o.nama}.</p>
          </section>

          {m && (
            <section className="m-card">
              <h2>Bayar lewat {m.nama}</h2>
              {m.gambar_url && <img className="c-qris" src={m.gambar_url} alt={`Kode ${m.nama}`} />}
              <div className="d-dl">
                {m.nomor && <p><span>{LABEL_NOMOR[m.jenis] ?? 'Nomor'}</span><span className="c-copy"><b>{m.nomor}</b><Salin teks={m.nomor.replace(/[\s-]/g, '')} /></span></p>}
                {m.atas_nama && <p><span>Atas nama</span><b>{m.atas_nama}</b></p>}
              </div>
              {m.petunjuk && <ol className="d-step" style={{ marginTop: 16 }}>{m.petunjuk.split('\n').map((x) => x.trim()).filter(Boolean).map((x, i) => <li key={i}>{x}</li>)}</ol>}
            </section>
          )}

          <section className="m-card">
            {o.dilaporkan_at ? (
              <>
                <h2>Terima kasih, pembayaran sedang dicek</h2>
                <p className="m-muted">Setelah dicek, data masuk member dikirim ke email {o.email}. Cek juga folder spam. Belum masuk dalam beberapa jam? Hubungi kami via WhatsApp.</p>
                {!o.ada_bukti && <Lapor token={token} ulang kode={kode} nilai={o.harga} />}
                <a className="btn out sm" style={{ marginTop: 12 }} href={waKonfirmasi} rel="noopener">Tanya via WhatsApp</a>
              </>
            ) : (
              <>
                <h2>Sudah bayar?</h2>
                <p className="m-muted" style={{ marginBottom: 12 }}>Unggah bukti transfer (opsional, tapi bikin pengecekan lebih cepat), lalu klik tombol di bawah.</p>
                <Lapor token={token} kode={kode} nilai={o.harga} />
                <p className="m-muted" style={{ marginTop: 12 }}>Ada kendala? <a href={waKonfirmasi} rel="noopener">Chat WhatsApp</a></p>
              </>
            )}
          </section>
        </div>
        <aside className="m-card c-sum">
          <h2>Ringkasan pesanan</h2>
          <div className="d-dl">
            <p><span>Kode</span><b>{kode}</b></p>
            {o.addons?.length ? <>
              <p><span>{o.produk}</span>{rupiah(o.harga - o.addons.reduce((n, x) => n + x.harga, 0))}</p>
              {o.addons.map((x) => <p key={x.nama}><span>+ {x.nama}</span>{rupiah(x.harga)}</p>)}
            </> : <p><span>Produk</span><b>{o.produk}</b></p>}
            <p><span>Nama</span>{o.nama}</p>
            <p><span>Email</span><span className="c-wrap-txt">{o.email}</span></p>
            <p><span>WhatsApp</span>{o.wa}</p>
            {m && <p><span>Metode</span>{m.nama}</p>}
            <p className="c-total"><span>Total</span><b>{rupiah(o.harga)}</b></p>
          </div>
          <div className="c-trust">
            <p><LockKeyhole size={18} strokeWidth={1.75} aria-hidden /><span><b>Link pribadi</b>Simpan halaman ini untuk cek status pesanan.</span></p>
            <p><UserRoundCheck size={18} strokeWidth={1.75} aria-hidden /><span><b>Dicek manual</b>Setelah pembayaran dicek, data masuk member dikirim ke email kamu (cek folder spam).</span></p>
            <p><MessageCircle size={18} strokeWidth={1.75} aria-hidden /><span><b>Butuh bantuan?</b><a href={waKonfirmasi} rel="noopener">Tanya via WhatsApp</a></span></p>
          </div>
        </aside>
        </>
      )}
      </div>
      </section>
    </main>
  );
}
