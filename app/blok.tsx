// Potongan tampilan yang dipakai di beberapa halaman (landing di beranda).
import { BUY_URL, LYNK_URL, WA_URL, PRICE, PRICE_NORMAL, rupiah } from './config';
import { faq } from './content';
import { Fredoka } from 'next/font/google';

const huruf = Fredoka({ subsets: ['latin'], weight: '700' });

export const Check = () => <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" /><path d="M5.6 10.4l2.9 2.8 5.9-6.2" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Arrow = () => <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Wordmark = () => <span className={`fk ${huruf.className}`} role="img" aria-label="Faktoon">FAKT<span className="fk-oo"><i className="fk-mata" /><i className="fk-mata" /><i className="fk-dasi" /></span>N</span>;
export const Mark = () => <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><defs><linearGradient id="fsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a4fd0" /><stop offset="1" stopColor="#38228a" /></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="11" fill="url(#fsg)" /><path d="M16 13.2v13.6c0 .9 1 1.5 1.8 1l10.6-6.8c.7-.5.7-1.5 0-2l-10.6-6.8c-.8-.5-1.8.1-1.8 1z" fill="#fff" /><circle cx="31" cy="9" r="5" fill="#d6f36a" stroke="#fff" strokeWidth="2" /></svg>;

const pack: string[] = [
  'Faktoon Ilustrasi: video tema Terang dan Gelap, plus video panjang YouTube',
  'Faktoon Kartun: gaya Geng (tokoh kartun punyamu sendiri), Kartun, dan Presenter',
  'Cover dan caption siap tempel untuk tiap video',
  'Panduan PDF, prompt siap salin, dan contoh episode',
  'Update gratis untuk pembeli',
];
const lengkap: string[] = [
  'Sudut kamera berganti: close-up, dorong, potong ke dalam, dari atas, hentakan',
  'Gaya Geng: pilih satu dari tiga geng acak, beri nama, lalu pakai di semua video',
  'Tiga pilihan cover tiap video, dengan nama, warna, dan logo channel kamu',
  '7 ruangan dan 12 palet warna, jadi tampilan tiap video bisa beda',
  'Langkah opsional: rapikan naskah di ChatGPT',
  'Cek otomatis komputermu sudah siap atau belum',
  'File lisensi font dan kode yang diadaptasi',
];
const need: [string, string, string[]][] = [
  ['Dibayar terpisah', 'bayar', ['Claude Code + langganan Claude berbayar', 'Suara: ElevenLabs atau rekaman sendiri. Faktoon Kartun juga bisa pakai API Key Google']],
  ['Gratis, dipandu Claude', 'gratis', ['Node.js 20+', 'Google Chrome', 'ffmpeg, pengolah video', 'Python dan faster-whisper, pembuat subtitle']],
  ['Opsional', 'ops', ['Akun Tripo, untuk cover 3D']],
];

// Kartu harga + daftar yang perlu disiapkan.
export function Penawaran({ rv = '' }: { rv?: string }) {
  return (
    <>
    <div className={`offer${rv}`}>
      <div className="ocard">
        <div className="otags"><span className="tag-lime">Harga perkenalan</span><span className="tag-save">Hemat {rupiah(PRICE_NORMAL - PRICE)}</span></div>
        <p className="oname">Faktoon, dua skill dalam satu paket</p>
        <div className="obig" aria-label={`Harga perkenalan ${rupiah(PRICE)}, harga normal ${rupiah(PRICE_NORMAL)}`}><b>{rupiah(PRICE)}</b><s>{rupiah(PRICE_NORMAL)}</s></div>
        <p className="ofine"><b>Bayar {rupiah(PRICE)} sekali saja.</b> Harga normal {rupiah(PRICE_NORMAL)}. Belum termasuk langganan Claude dan biaya suara.</p>
        <ul className="inc">{pack.map((x) => <li key={x}><Check />{x}</li>)}</ul>
        <a className="btn lime xl" href={BUY_URL} rel="noopener">Beli paket, {rupiah(PRICE)} <Arrow /></a>
        {!LYNK_URL && <p className="ogar">Bayar via transfer atau e-wallet, data masuk member dikirim ke email setelah pembayaran dicek.</p>}
        <a className="olink" href={WA_URL} rel="noopener">Ada yang mau ditanyain dulu? Chat WhatsApp, dijawab langsung</a>
      </div>
      <div className="need">
        <h3>Yang perlu kamu siapkan</h3>
        <p>Dibayar atau dipasang terpisah. Claude bantu cek komputermu sampai muncul &quot;Siap bikin video&quot;.</p>
        {need.map(([g, k, items]) => (
          <div className={`ngrp ${k}`} key={g}><h4>{g}</h4><ul>{items.map((n) => <li key={n}>{n}</li>)}</ul></div>
        ))}
        <p className="small">Paket gratis ElevenLabs tidak boleh untuk konten komersial. Model Tripo tidak ikut paket.</p>
      </div>
    </div>
    <details className="lic" style={{ marginTop: 16 }}>
      <summary>Lihat isi lengkap paket</summary>
      <ul>{lengkap.map((x) => <li key={x}>{x}</li>)}</ul>
    </details>
    </>
  );
}

// Daftar FAQ + catatan lisensi.
export function DaftarFaq() {
  return (
    <div className="faq-r">
      <div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      <details className="lic" id="lisensi">
        <summary>Catatan lisensi</summary>
        <ul>
          <li><b>Remotion:</b> gratis untuk perorangan dan perusahaan maksimal 3 orang. Tim lebih besar butuh lisensi perusahaan. Cek remotion.dev/license.</li>
          <li><b>ElevenLabs:</b> paket gratis tidak boleh untuk konten komersial.</li>
          <li><b>Prinsip penyutradaraan</b> diadaptasi dari video-director oleh win4r (MIT).</li>
          <li><b>Font di template</b> Montserrat dan JetBrains Mono, SIL OFL 1.1.</li>
          <li><b>Efek suara, cover, thumbnail</b> disintesis dari kode, tanpa aset luar.</li>
          <li><b>Model Tripo</b> (opsional) milik pembuatnya dan tidak ikut paket.</li>
          <li><b>Video yang dihasilkan</b> bersifat info umum, bukan pengganti saran profesional.</li>
        </ul>
      </details>
    </div>
  );
}
