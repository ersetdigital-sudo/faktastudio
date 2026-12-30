import type { Metadata } from 'next';
import { sb } from '../../(member)/sb';
import { buatPesanan } from '../../(member)/aksi-bayar';
import Crumb from '../Crumb';
import '../../(member)/member.css';
import './checkout.css';
import { Contoh } from './Contoh';
import { Kirim } from './Kirim';
import { Siap } from './Siap';
import { PilihAddon, RincianAddon, TotalLive, type AddonPublik } from './Addons';
import { PRICE, PRICE_NORMAL, PRODUK, WA_BELI_URL, WA_URL, rupiah } from '../../config';
import { Check, Clapperboard, CreditCard, FileText, LockKeyhole, MessageCircle, Palette, RefreshCw, ShieldCheck, UserRoundCheck, type LucideIcon } from 'lucide-react';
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

const DAPAT: [LucideIcon, string, string][] = [
  [Clapperboard, 'Faktoon Kartun', 'Gaya Geng, Kartun, dan Presenter.'],
  [Palette, 'Faktoon Ilustrasi', 'Tema Terang, Gelap, dan video panjang.'],
  [FileText, 'Dua panduan PDF', 'Dari pasang sampai upload.'],
  [RefreshCw, 'Update gratis', 'Tanpa langganan dari kami.'],
];
const CENTANG = <Check size={18} strokeWidth={3} aria-hidden />;

export default async function Checkout({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  const s = await sb();
  const { data } = await s.from('metode_bayar').select('id, jenis, nama, nomor, atas_nama, petunjuk, gambar_url').eq('aktif', true).order('urutan').order('id');
  const metode = (data ?? []) as Metode[];
  const { data: ad } = await s.from('addons').select('id, nama, deskripsi, harga, ikon, gambar_url, badge').eq('aktif', true).order('urutan').order('id');
  const addons = (ad ?? []) as AddonPublik[];

  return (
    <main id="isi" className="c-page">
      <section className="wrap s-hero c-hero k-hero">
        <Crumb items={[['Beranda', '/'], ['Checkout', '/checkout']]} />
        <h1>Checkout</h1>
      </section>
      <section className="wrap s-sec">
      <div className="k-grid">
        <div className="k-kiri">
          <Contoh />
          <section className="m-card">
            <h2>Yang kamu dapat</h2>
            <ul className="k-dapat">
              {DAPAT.map(([Ico, t, d]) => <li key={t}><Ico size={22} strokeWidth={1.75} aria-hidden /><span><b>{t}</b>{d}</span></li>)}
            </ul>
          </section>
          <Siap wa={WA_URL} />
        </div>
        <section className="m-card k-form">
          <h2>{PRODUK}</h2>
          <p className="k-harga"><b>{rupiah(PRICE)}</b><s aria-label={`Harga normal ${rupiah(PRICE_NORMAL)}`}>{rupiah(PRICE_NORMAL)}</s></p>
          <p className="m-muted">Harga perkenalan. Sekali bayar, update gratis.</p>
          {q.galat && <p className="m-err" style={{ marginTop: 14 }}>{GALAT[q.galat] ?? GALAT.gagal}</p>}
          {metode.length ? (
            <form action={buatPesanan} className="m-form">
              <label>Nama lengkap<span className="k-isi"><input className="m-in" name="nama" autoComplete="name" placeholder="Nama kamu" defaultValue={q.nama} required minLength={2} maxLength={80} />{CENTANG}</span></label>
              <label>Email<span className="k-isi"><input className="m-in" name="email" type="email" autoComplete="email" placeholder="nama@email.com" defaultValue={q.email} required maxLength={120} />{CENTANG}</span><small className="m-muted">Data masuk member dikirim ke sini.</small></label>
              <label>Nomor WhatsApp<span className="k-isi"><input className="m-in" name="wa" type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" defaultValue={q.wa} required pattern="[0-9+ \-]{9,18}" />{CENTANG}</span></label>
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
              {addons.length > 0 && <><PilihAddon list={addons} />
              <div className="d-dl">
                <p><span>{PRODUK}</span><b>{rupiah(PRICE)}</b></p>
                <RincianAddon />
                <p className="c-total"><span>Total</span><b><TotalLive dasar={PRICE} /></b></p>
              </div></>}
              <Kirim dasar={PRICE} galat={q.galat && (q.galat in GALAT ? q.galat : 'gagal')} />
            </form>
          ) : (
            <div className="m-ok" style={{ marginTop: 16 }}>
              <p>Metode pembayaran sedang disiapkan. Untuk sementara, pesan lewat WhatsApp dulu ya.</p>
              <a className="btn pri sm" style={{ marginTop: 10 }} href={WA_BELI_URL} rel="noopener">Pesan via WhatsApp</a>
            </div>
          )}
          <a className="k-wa" href={WA_URL} rel="noopener"><MessageCircle size={19} strokeWidth={2} aria-hidden />Tanya lewat WhatsApp</a>
          <div className="c-trust">
            <p><ShieldCheck size={18} strokeWidth={1.75} aria-hidden /><span><b>Belum langsung bayar</b>Setelah tombol ditekan, nomor tujuan dan cara bayarnya baru muncul.</span></p>
            <p><UserRoundCheck size={18} strokeWidth={1.75} aria-hidden /><span><b>Pembayaran dicek manual</b>Setelah dicek, data masuk member dikirim ke email kamu (cek folder spam).</span></p>
            <p><LockKeyhole size={18} strokeWidth={1.75} aria-hidden /><span><b>Data aman</b>Hanya dipakai untuk pesanan dan akun member.</span></p>
          </div>
        </section>
      </div>
      </section>
    </main>
  );
}
