import type { Metadata } from 'next';
import { sb } from '../../(member)/sb';
import { buatPesanan } from '../../(member)/aksi-bayar';
import Crumb from '../Crumb';
import '../../(member)/member.css';
import { Kirim } from './Kirim';
import { PilihAddon, RincianAddon, TotalLive, type AddonPublik } from './Addons';
import { PRICE, PRICE_NORMAL, PRODUK, WA_BELI_URL, WA_URL, rupiah } from '../../config';
import { CreditCard, LockKeyhole, MessageCircle, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { IKON_JENIS, LABEL_JENIS, type Metode } from '../../(member)/metode';

export const metadata: Metadata = { title: 'Checkout', referrer: 'origin', robots: { index: false, follow: false } };

const GALAT: Record<string, string> = {
  nama: 'Nama minimal 2 huruf ya.',
  email: 'Format email belum benar. Akses member dikirim ke email ini.',
  wa: 'Nomor WhatsApp belum benar. Contoh: 081234567890.',
  metode: 'Pilih metode pembayaran dulu.',
  sibuk: 'Terlalu banyak pesanan dalam waktu singkat. Coba lagi beberapa menit lagi.',
  gagal: 'Pesanan gagal dibuat. Coba lagi sebentar lagi.',
};

export default async function Checkout({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  const s = await sb();
  const { data } = await s.from('metode_bayar').select('id, jenis, nama, nomor, atas_nama, petunjuk, gambar_url').eq('aktif', true).order('urutan').order('id');
  const metode = (data ?? []) as Metode[];
  const { data: ad } = await s.from('addons').select('id, nama, deskripsi, harga, ikon, gambar_url, badge').eq('aktif', true).order('urutan').order('id');
  const addons = (ad ?? []) as AddonPublik[];

  return (
    <main id="isi" className="c-page">
      <section className="wrap s-hero c-hero">
        <Crumb items={[['Beranda', '/'], ['Checkout', '/checkout']]} />
        <h1>Checkout</h1>
        <p className="lead">Isi data, pilih cara bayar, lalu ikuti instruksinya. Akses member dikirim setelah pembayaran dicek.</p>
      </section>
      <section className="wrap s-sec">
      <div className="c-grid">
        <section className="m-card">
          <h2>Data pembeli</h2>
          {q.galat && <p className="m-err" style={{ marginBottom: 14 }}>{GALAT[q.galat] ?? GALAT.gagal}</p>}
          {metode.length ? (
            <form action={buatPesanan} className="m-form">
              <label>Nama lengkap<input className="m-in" name="nama" autoComplete="name" defaultValue={q.nama} required minLength={2} maxLength={80} /></label>
              <label>Email<input className="m-in" name="email" type="email" autoComplete="email" defaultValue={q.email} required maxLength={120} /><small className="m-muted">Data masuk member dikirim ke email ini. Pastikan benar.</small></label>
              <label>Nomor WhatsApp<input className="m-in" name="wa" type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" defaultValue={q.wa} required pattern="[0-9+ \-]{9,18}" /><small className="m-muted">Untuk bantuan kalau ada kendala.</small></label>
              <input className="c-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <fieldset className="c-met">
                <legend>Metode pembayaran</legend>
                {metode.map((m, i) => {
                  const Ico = IKON_JENIS[m.jenis] ?? CreditCard;
                  return (
                    <label key={m.id} className="c-opt">
                      <input type="radio" name="metode" value={m.id} required defaultChecked={i === 0} />
                      <span className="c-ico"><Ico size={20} strokeWidth={1.75} aria-hidden /></span>
                      <span><b>{m.nama}</b><small>{LABEL_JENIS[m.jenis] ?? m.jenis}</small></span>
                    </label>
                  );
                })}
              </fieldset>
              {addons.length > 0 && <PilihAddon list={addons} />}
              <Kirim dasar={PRICE} galat={q.galat && (q.galat in GALAT ? q.galat : 'gagal')} />
              <p className="m-muted c-safe"><ShieldCheck size={16} strokeWidth={2} aria-hidden />Nomor rekening dan instruksi muncul setelah klik tombol di atas.</p>
            </form>
          ) : (
            <div className="m-ok">
              <p>Metode pembayaran sedang disiapkan. Untuk sementara, pesan lewat WhatsApp dulu ya.</p>
              <a className="btn pri sm" style={{ marginTop: 10 }} href={WA_BELI_URL} rel="noopener">Pesan via WhatsApp</a>
            </div>
          )}
        </section>
        <aside className="m-card c-sum">
          <h2>Ringkasan</h2>
          <div className="d-dl">
            <p><span>Produk</span><b>{PRODUK}</b></p>
            <p><span>Harga normal</span><s>{rupiah(PRICE_NORMAL)}</s></p>
            <p><span>Harga perkenalan</span><b>{rupiah(PRICE)}</b></p>
            <RincianAddon />
            <p className="c-total"><span>Total</span><b><TotalLive dasar={PRICE} /></b></p>
          </div>
          <ul className="d-isi sm" style={{ marginTop: 14 }}>
            <li>Sekali bayar, bukan langganan</li>
            <li>Unduh paket dan panduan di member area</li>
            <li>Update gratis</li>
          </ul>
          <div className="c-trust">
            <p><LockKeyhole size={18} strokeWidth={1.75} aria-hidden /><span><b>Data aman</b>Hanya dipakai untuk pesanan dan akun member.</span></p>
            <p><UserRoundCheck size={18} strokeWidth={1.75} aria-hidden /><span><b>Dicek manual</b>Setelah pembayaran dicek, data masuk member dikirim ke email kamu (cek folder spam).</span></p>
            <p><MessageCircle size={18} strokeWidth={1.75} aria-hidden /><span><b>Butuh bantuan?</b><a href={WA_URL} rel="noopener">Tanya via WhatsApp</a></span></p>
          </div>
        </aside>
      </div>
      </section>
    </main>
  );
}
