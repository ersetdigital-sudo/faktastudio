// Potongan tampilan yang dipakai di beberapa halaman (landing di beranda).
import { BUY_URL, LYNK_URL, WA_URL, PRICE, PRICE_NORMAL, rupiah } from './config';
import { faq } from './content';
import { Fredoka } from 'next/font/google';

const huruf = Fredoka({ subsets: ['latin'], weight: '700' });

export const Check = () => <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" /><path d="M5.6 10.4l2.9 2.8 5.9-6.2" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Arrow = () => <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Wordmark = () => <span className={`fk ${huruf.className}`} role="img" aria-label="Faktoon">FAKT<span className="fk-oo"><i className="fk-mata" /><i className="fk-mata" /><i className="fk-dasi" /></span>N</span>;
export const Mark = () => <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><defs><linearGradient id="fsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a4fd0" /><stop offset="1" stopColor="#38228a" /></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="11" fill="url(#fsg)" /><path d="M16 13.2v13.6c0 .9 1 1.5 1.8 1l10.6-6.8c.7-.5.7-1.5 0-2l-10.6-6.8c-.8-.5-1.8.1-1.8 1z" fill="#fff" /><circle cx="31" cy="9" r="5" fill="#d6f36a" stroke="#fff" strokeWidth="2" /></svg>;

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

// Harga di kiri, isi paket yang sebenarnya di kanan, rincian syarat di bawah.
export function Penawaran({ rv = '' }: { rv?: string }) {
  const foto = (src: string, w = 270, h = 480, alt = '') => <img src={`/media/${src}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />;
  return (
    <>
      <div className={`hg${rv}`}>
        <div className="hg-bayar">
          <p className="hg-nama">Paket Faktoon</p>
          <p className="hg-angka"><b>{rupiah(PRICE)}</b><s aria-label={`Harga normal ${rupiah(PRICE_NORMAL)}`}>{rupiah(PRICE_NORMAL)}</s></p>
          <p className="hg-sub">Harga perkenalan. Kamu hemat {rupiah(PRICE_NORMAL - PRICE)}.</p>
          <a className="btn nyala hg-beli" href={BUY_URL} rel="noopener">Beli sekarang <Arrow /></a>
          <ul className="hg-janji">
            <li><Check />Sekali bayar, bukan langganan</li>
            <li><Check />Update berikutnya gratis</li>
            <li><Check />Bisa tanya langsung lewat WhatsApp</li>
          </ul>
          <p className="hg-ket"><b>Belum termasuk:</b> langganan Claude berbayar dan biaya suara.{!LYNK_URL && ' Bayar via transfer atau e-wallet, data masuk member dikirim ke email setelah pembayaran dicek.'}</p>
          <a className="hg-wa" href={WA_URL} rel="noopener">Tanya dulu lewat WhatsApp</a>
        </div>
        <div className="hg-isi" role="group" aria-label="Isi paket">
          <article className="hg-geng"><div>{foto('geng-2.webp', 648, 420, 'Tokoh kartun gaya Geng')}</div><h3>Faktoon Kartun</h3><p>Geng, Kartun, dan Presenter</p></article>
          <article className="hg-ilus"><div>{foto('cover-otak-kosong.webp')}{foto('cover-air-fryer.webp')}</div><h3>Faktoon Ilustrasi</h3><p>Terang, Gelap, dan video panjang</p></article>
          <article className="hg-pdf"><div>{foto('panduan-1.webp', 360, 509, 'Sampul panduan Faktoon Kartun')}{foto('panduan-2.webp', 360, 509, 'Sampul panduan Faktoon Ilustrasi')}</div><h3>Dua panduan PDF</h3><p>Dari pasang sampai upload</p></article>
          <article className="hg-cap"><div><p>Kenapa Motong Bawang Bikin Nangis, Tapi Bawang Putih Nggak?</p><span>#shorts</span></div><h3>Cover dan caption</h3><p>Ikut jadi di tiap video</p></article>
        </div>
      </div>
      <div className={`hg-rinci${rv}`}>
        <details>
          <summary>Yang perlu kamu siapkan</summary>
          <div className="siap">{need.map(([g, k, items]) => <div className={k} key={g}><h4>{g}</h4><ul>{items.map((n) => <li key={n}>{n}</li>)}</ul></div>)}</div>
          <p>Claude bantu cek komputermu sampai siap. Paket gratis ElevenLabs tidak boleh untuk konten komersial. Model Tripo tidak ikut paket.</p>
        </details>
        <details>
          <summary>Fitur lengkap di dalam paket</summary>
          <ul>{lengkap.map((x) => <li key={x}>{x}</li>)}</ul>
        </details>
      </div>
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
