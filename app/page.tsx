import { SITE_URL, BUY_URL, LYNK_URL, WA_URL, WA_TAMPIL, PRICE, PRICE_NORMAL, SHOW_PREVIEW_NOTE, rupiah } from './config';
import { DESC, DEF, faq } from './content';
import Interaktif from './Interaktif';
import { BadgeCheck, Clapperboard, Image as ImageIcon, PenLine, type LucideIcon } from 'lucide-react';

const og = `${SITE_URL}/media/og.jpg`;
const vid = (name: string, description: string, file: string, poster: string, duration: string) => ({
  '@context': 'https://schema.org', '@type': 'VideoObject', name, description, inLanguage: 'id',
  thumbnailUrl: `${SITE_URL}/media/${poster}`, contentUrl: `${SITE_URL}/media/${file}`, uploadDate: '2026-12-09', duration,
  publisher: { '@type': 'Organization', name: 'Fakta Studio' },
});
const ld = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Fakta Studio', url: `${SITE_URL}/`, logo: og },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Fakta Studio', url: `${SITE_URL}/`, inLanguage: 'id' },
  {
    '@context': 'https://schema.org', '@type': ['Product', 'SoftwareApplication'], name: 'Fakta Studio V2, skill Claude Code untuk video fakta unik', brand: { '@type': 'Brand', name: 'Fakta Studio' },
    description: DEF, image: [og, `${SITE_URL}/media/cover-bawang.jpg`, `${SITE_URL}/media/thumb16-light.jpg`],
    applicationCategory: 'MultimediaApplication', operatingSystem: 'Windows, macOS, Linux (lewat Claude Code)', inLanguage: 'id',
    category: 'Skill Claude Code untuk video', keywords: 'skill Claude Code, video fakta unik, template video fakta unik, video edukasi AI, Shorts, Reels, TikTok',
    offers: { '@type': 'Offer', price: String(PRICE), priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: `${SITE_URL}/` },
  },
  vid('Kenapa motong bawang bikin nangis? Contoh video pendek Fakta Studio', 'Contoh video fakta unik 9:16 untuk Shorts, Reels, dan TikTok yang dibuat dengan Fakta Studio dan Claude Code.', 'bawang.mp4', 'bawang-poster.jpg', 'PT45S'),
  vid('Kenapa motong bawang bikin nangis? Versi video panjang YouTube', 'Contoh video edukasi panjang 16:9 untuk YouTube, dibagi 8 bagian, dibuat dengan Fakta Studio dan Claude Code.', 'panjang.mp4', 'panjang-poster-awal.jpg', 'PT4M42S'),
  vid('Kenapa susah berhenti scroll? Contoh template terang', 'Contoh video pendek fakta unik dengan template terang Fakta Studio.', 'short-terang-suara.mp4', 'short-terang-suara-poster.jpg', 'PT58S'),
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

// Versi hemat untuk tampil di halaman (asli tetap disimpan, JSON-LD & og tetap pakai .jpg):
// gambar .jpg -> .webp, video contoh -> *-hemat.mp4 (dikompres ulang, kemiripan >99%).
const m = (f: string) => 'media/' + f.replace(/\.jpg$/, '.webp').replace(/^(bawang|short-terang-suara|short-gelap-suara|bawang-gelap-suara)\.mp4$/, '$1-hemat.mp4');
// pemilih template di bagian harga: [judul episode, file video, poster, label durasi]
type Ep = [string, string, string, string];
const pilih: { id: string; nama: string; sub: string; judul: string; desc: string; ciri: string[]; eps: Ep[]; note?: string; thumb?: string; wide?: boolean }[] = [
  { id: 'terang', nama: 'Terang', sub: '2 contoh video · 9:16', judul: 'Template Terang', thumb: 'thumb16-light', desc: 'Bersih dan cerah, cocok buat edukasi santai.',
    ciri: ['Ilustrasi flat: meja, kamar, HP di tangan', 'Judul kiri atas, satu kata berwarna', 'Kartu putih untuk data dan sumber', 'Subtitle dengan sorotan kuning'],
    eps: [['Kenapa susah berhenti scroll?', 'short-terang-suara.mp4', 'cover-scroll-terang.jpg', '58 detik'], ['Kenapa motong bawang bikin nangis?', 'bawang.mp4', 'cover-bawang-terang.jpg', '45 detik']] },
  { id: 'gelap', nama: 'Gelap', sub: '2 contoh video · 9:16', judul: 'Template Gelap', thumb: 'thumb16-dark', desc: 'Kontras dan dramatis, cocok buat fakta yang bikin kaget.',
    ciri: ['Latar gelap dengan cahaya oranye dan biru', 'Judul di tengah, masuk bergantian kiri-kanan', 'Transisi geser cepat dengan blur', 'Subtitle putih tebal, kata penting kuning'],
    eps: [['Kenapa susah berhenti scroll?', 'short-gelap-suara.mp4', 'cover-scroll-gelap.jpg', '58 detik'], ['Kenapa motong bawang bikin nangis?', 'bawang-gelap-suara.mp4', 'cover-bawang-gelap.jpg', '45 detik']],
    note: 'Dua naskahnya sama dengan contoh Terang, jadi bedanya kelihatan jelas.' },
  { id: 'panjang', nama: 'Video panjang', sub: 'YouTube · 16:9', judul: 'Video panjang YouTube', desc: 'Topik yang sama dibuat versi lengkap 16:9, dibagi per bagian.',
    ciri: ['Format 16:9 untuk YouTube', 'Dibagi 8 bagian dengan judul bab', 'Ikut tema Terang atau Gelap', 'Thumbnail YouTube ikut dibuat'],
    eps: [['Kenapa motong bawang bikin nangis? (tema Terang)', 'panjang.mp4', 'panjang-poster-awal.jpg', '4 menit 42 detik']], wide: true },
];
const Play = () => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>;

// masalah pembeli -> langkah Fakta Studio yang membereskannya: [judul (*kata* disorot), keluhan, solusi, langkah]
const masalah: [string, string, string, number][] = [
  ['Riset lama, takut *salah*', 'Cari fakta ke sana-sini, terus masih ragu: ini beneran atau cuma katanya?', 'Claude riset ke sumber asli. Yang belum pasti ditandai, jadi kamu tahu mana yang perlu dicek ulang.', 1],
  ['Bingung nyusun *naskah*', 'Faktanya sudah ada, tapi merangkainya jadi cerita singkat yang enak didengar itu susah.', 'Claude kasih naskah yang siap kamu rekam.', 1],
  ['*Subtitle* dipasang satu-satu', 'Habis rekam suara, masih harus pasang subtitle kata per kata biar pas sama suaranya.', 'Subtitle per kata disusun otomatis dari rekaman suaramu.', 2],
  ['Harus jago *edit video*', 'Animasi dan editing butuh software dan skill yang belajarnya lama.', 'Animasi jadi otomatis dari template. Kamu nggak perlu buka software edit.', 2],
  ['*Cover & caption* tiap platform', 'Video jadi pun belum selesai: masih harus bikin cover, thumbnail, dan caption untuk tiap platform.', 'Cover, thumbnail, dan teks postingan ikut jadi, dipisah per platform.', 3],
  ['Tampilan *beda-beda* tiap episode', 'Karena dikerjain manual, gaya video sering berubah dan susah dijaga tetap sama.', 'Pakai template Terang atau Gelap, tampilan tiap episode tetap seragam. Revisi cukup lewat chat.', 3],
];
const steps: [string, string, string][] = [
  ['Ketik topik', 'Claude riset ke sumber asli, lalu kasih naskah yang siap kamu tempel ke ElevenLabs.', '"bikin video short soal kenapa kita suka nunda kerjaan"'],
  ['Rekam suara', 'Pakai ElevenLabs atau suaramu sendiri. Subtitle per kata, animasi, dan cover disusun otomatis.', '"ini mp3-nya, lanjut"'],
  ['Cek, lalu upload', 'Lihat dulu hasilnya sebelum dijadikan video final. Ada yang kurang? Bilang aja lewat chat. Hasil akhirnya langsung dipisah per platform.', '"oke, jadiin video final terus siapin buat upload"'],
];
const gets: [LucideIcon, string, string][] = [
  [Clapperboard, 'Video siap upload', 'Video 9:16 di bawah 1 menit, atau video panjang YouTube yang dibagi per bagian.'],
  [ImageIcon, 'Cover & thumbnail', 'Sampul tiap video pendek dan thumbnail YouTube, warnanya ikut tema.'],
  [PenLine, 'Teks postingan', 'Judul, caption, hashtag, dan sumber untuk Shorts, Reels, TikTok, dan YouTube.'],
  [BadgeCheck, 'Fakta ada sumbernya', 'Tiap fakta dicek ke sumber asli. Yang belum pasti ditandai, jadi kamu tahu mana yang perlu dicek ulang.'],
];
const who: [string, string, string][] = [
  ['Kreator edukasi', 'Ide banyak, tapi satu video bisa makan seharian.', 'Claude yang riset dan produksi, kamu fokus ke topik dan suara.'],
  ['Guru dan dosen', 'Mau materi jadi video pendek tanpa belajar software edit.', 'Cukup ngobrol pakai bahasa sehari-hari, faktanya bersumber.'],
  ['UMKM dan brand', 'Butuh konten edukasi rutin tanpa bayar editor tiap episode.', 'Bikin seri fakta seputar bidangmu dengan gaya yang konsisten.'],
  ['Agensi dan admin sosmed', 'Harus kirim banyak konten ke klien dalam format tiga platform.', 'Satu topik langsung jadi paket posting lengkap per platform.'],
];
const compare: [string, string, string][] = [
  ['Riset', 'Cari sendiri, sering lupa catat sumber', 'Dicek ke sumber asli, ditulis di caption'],
  ['Animasi', 'Belajar software edit atau bayar editor', 'Digambar dari kode, gaya sama tiap episode'],
  ['Subtitle', 'Ketik dan sinkronkan manual', 'Muncul otomatis kata per kata, termasuk file subtitle untuk YouTube'],
  ['Revisi', 'Edit ulang, export dari awal', 'Cukup bilang lewat chat, yang diubah bagian itu saja'],
  ['Posting', 'Siapkan cover dan caption satu per satu', 'Satu folder per video, isi per platform'],
];
const pack: string[] = [
  'Skill Fakta Studio, sekali pasang dipakai terus',
  '2 template siap pakai: Terang dan Gelap',
  'Update gratis, termasuk template baru nanti',
  'Bisa video pendek dan video panjang YouTube',
  'Cover dan thumbnail jadi otomatis',
  'Cek otomatis komputermu sudah siap atau belum',
  'Panduan PDF dan contoh prompt tinggal salin',
  'File lisensi font dan kode yang diadaptasi',
]
const need: [string, string, string[]][] = [
  ['Dibayar terpisah', 'bayar', ['Claude Code + langganan Claude berbayar', 'Akun ElevenLabs (pengisi suara AI) atau suara sendiri']],
  ['Gratis, dipandu Claude', 'gratis', ['Node.js 20+', 'Google Chrome', 'ffmpeg, pengolah video', 'Python dan faster-whisper, pembuat subtitle']],
  ['Opsional', 'ops', ['Akun Tripo, untuk cover 3D']],
];

const Check = () => <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" /><path d="M5.6 10.4l2.9 2.8 5.9-6.2" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Arrow = () => <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Mark = () => <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><defs><linearGradient id="fsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a4fd0" /><stop offset="1" stopColor="#38228a" /></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="11" fill="url(#fsg)" /><path d="M16 13.2v13.6c0 .9 1 1.5 1.8 1l10.6-6.8c.7-.5.7-1.5 0-2l-10.6-6.8c-.8-.5-1.8.1-1.8 1z" fill="#fff" /><circle cx="31" cy="9" r="5" fill="#d6f36a" stroke="#fff" strokeWidth="2" /></svg>;
const Logo = () => <a className="logo" href="#" aria-label="Fakta Studio, ke atas"><Mark /><span className="wm"><b>fakta</b><i>studio</i><em>V2</em></span></a>;
// hasil per platform, contoh asli episode bawang dari paket: [nama, kelas warna, gambar, isi, cuplikan caption, layar lebar?]
// Ikon kecil penanda platform tujuan (bukan logo resmi/kerja sama).
const PlatIco = ({ k }: { k: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    {k === 'yt' && <><rect x="1" y="4" width="22" height="16" rx="5" fill="#ff0033" /><path d="M10 8.5v7l6-3.5z" fill="#fff" /></>}
    {k === 'ig' && <><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".45" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#igg)" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.3" fill="#fff" /></>}
    {k === 'tt' && <><rect x="2" y="2" width="20" height="20" rx="6" fill="#111" /><path d="M13.2 6v8.1a2.6 2.6 0 1 1-2.2-2.6" fill="none" stroke="#25f4ee" strokeWidth="2" transform="translate(-.6 .4)" /><path d="M13.2 6v8.1a2.6 2.6 0 1 1-2.2-2.6M13.2 6c.4 1.9 1.6 3 3.6 3.2" fill="none" stroke="#fff" strokeWidth="2" /></>}
  </svg>
);
const plats: [string, string][] = [['yt', 'YouTube Shorts'], ['ig', 'Instagram Reels'], ['tt', 'TikTok']];
const why: [string, string, string, string][] = [
  ['src', 'Fakta ada sumbernya', 'Tiap fakta dicek ke sumber asli.', 'Sumber: jurnal & situs resmi'],
  ['wand', 'Tanpa software edit', 'Animasi dan subtitle jadi otomatis.', 'Cukup ngobrol sama Claude'],
  ['pal', 'Gaya konsisten', 'Tampilan sama tiap episode.', 'Terang atau gelap'],
  ['chat', 'Revisi lewat chat', 'Bilang aja, bagian itu yang diubah.', '"judulnya ganti kuning ya"'],
  ['share', 'Satu topik, 4 platform', 'Shorts, Reels, TikTok, YouTube.', 'Cover & teks postingan ikut'],
  ['tag', 'Sekali bayar, update gratis', 'Tanpa langganan bulanan dari kami.', 'Update gratis untuk pembeli'],
];
const Ico = ({ n }: { n: string }) => {
  const d: Record<string, React.ReactNode> = {
    src: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5M8.5 11l1.8 1.8 3.4-3.6" /></>,
    wand: <><path d="M4 20L15 9M13 7l4 4" /><path d="M18 3v3M16.5 4.5h3M7 3v2M6 4h2M20 13v2M19 14h2" /></>,
    pal: <><path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.5-2.2-.6-1.3.3-2.8 1.8-2.8H18a3 3 0 003-3c0-5.5-4-10-9-10z" /><circle cx="7.5" cy="11" r="1.2" /><circle cx="10.5" cy="7" r="1.2" /><circle cx="15.5" cy="8" r="1.2" /></>,
    chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></>,
    share: <><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></>,
    tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></>,
  };
  return <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d[n]}</svg>;
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {SHOW_PREVIEW_NOTE && <div className="preview">Pratinjau: tombol beli dan WhatsApp masih memakai link sementara.</div>}
      <div className="topbar"><div className="wrap row"><span>Bikin video edukasi pakai AI · Shorts, Reels, TikTok, YouTube</span><nav aria-label="Bantuan"><a href="#faq">FAQ</a><a href="/masuk">Masuk member</a><a href={WA_URL} rel="noopener">WhatsApp</a></nav></div></div>
      <header className="top">
        <div className="wrap row">
          <Logo />
          <nav className="nav" aria-label="Navigasi">
            <a href="#contoh">Contoh</a><a href="#cara-kerja">Cara kerja</a><a href="#cocok">Cocok buat siapa</a><a href="#harga">Harga</a><a href="#faq">FAQ</a>
          </nav>
          <div className="top-cta"><a className="btn out sm hide-s" href="#contoh">Lihat contoh</a><a className="btn pri sm" href="#harga">Mulai sekarang</a></div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="h-head">
              <span className="h-kick">Skill Claude Code · video fakta 9:16</span>
              <h1>Ketik topiknya, jadi <mark>video fakta.</mark></h1>
              <p className="lead">Riset bersumber, naskah, subtitle, cover, dan caption dikerjakan Claude. Kamu tinggal rekam suara dan cek hasilnya.</p>
            </div>
            <div className="h-media">
              <div className="dev ph ph-main">
                <video className="auto" src={m('bawang.mp4')} poster={m('bawang-poster.jpg')} muted loop playsInline preload="none" aria-label="Contoh hasil: video pendek 45 detik, kenapa motong bawang bikin nangis"></video>
                <button className="snd" type="button">Nyalakan suara</button>
              </div>
              <span className="h-float f1" aria-hidden="true"><Check />Riset bersumber</span>
              <span className="h-float f2" aria-hidden="true"><Check />Subtitle per kata</span>
              <span className="h-float f3" aria-hidden="true"><Check />Cover &amp; caption</span>
              <span className="h-cap">Contoh asli · 45 detik</span>
            </div>
            <ul className="h-ticks">
              <li><Check />Tanpa skill edit video</li>
              <li><Check />2 template siap pakai</li>
              <li><Check />Sekali bayar</li>
              <li><Check />Update gratis</li>
            </ul>
            <div className="h-cta">
              <a className="btn pri lg" href={BUY_URL} rel="noopener">Mulai sekarang · {rupiah(PRICE)} <Arrow /></a>
              <a className="h-link" href="#contoh">Lihat contoh hasil ↓</a>
              <p className="h-note">Sekali bayar, bukan langganan. Pesan dan tanya langsung lewat WhatsApp.</p>
            </div>
          </div>
        </section>

        <section className="band masalah" id="masalah">
          <div className="wrap">
            <div className="mas-in">
              <div className="mas-head rv">
                <span className="kick">Masalahnya</span>
                <h2>Satu video fakta itu banyak banget tahapnya</h2>
                <p className="lead">Kalau dikerjain sendiri, idenya keburu basi sebelum videonya jadi. Mungkin kamu juga ngerasain ini:</p>
              </div>
              <ol className="mas-list">
                {masalah.map(([t, k, sol, l], i) => (
                  <li className="rv" key={t}>
                    <span className="mas-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{t.split('*').map((x, j) => (j % 2 ? <mark key={j}>{x}</mark> : x))}</h3>
                      <p className="mas-q">{k}</p>
                      <p className="mas-sol"><Arrow /><span><b>Di Fakta Studio:</b> {sol} <em>Langkah {l}</em></span></p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bridge rv">
              <div><b>Fakta Studio merapikan semua itu dalam satu alur.</b><span>Kamu pilih topik dan rekam suara, sisanya dikerjakan Claude. Kamu tinggal ngecek.</span></div>
              <ol className="bridge-steps">{steps.map(([t], i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
              <a className="btn lime lg" href="#apa-itu">Kenalan sama solusinya <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="band kenal" id="apa-itu">
          <div className="wrap kenal-in">
            <div className="kenal-l rv">
              <span className="kick">Solusinya</span>
              <h2>Kenalan sama Fakta Studio, <mark>tim produksi video fakta</mark> di dalam Claude</h2>
              <p className="kenal-def">Fakta Studio adalah <b>skill untuk Claude Code</b>. Gampangnya, skill itu buku resep plus perkakas: Claude jadi tahu persis cara bikin video fakta, dari riset sampai siap upload.</p>
              <ul className="kenal-pts">
                <li><span className="kp-ico" aria-hidden="true"><Ico n="chat" /></span><div><b>Kamu ngobrol, Claude ngerjain</b><span>Ketik topik pakai bahasa sehari-hari. Nggak perlu ngoding, nggak perlu buka software edit.</span></div></li>
                <li><span className="kp-ico" aria-hidden="true"><Ico n="src" /></span><div><b>Faktanya ada sumbernya</b><span>Tiap fakta dicek ke sumber asli. Yang belum pasti ditandai.</span></div></li>
                <li><span className="kp-ico" aria-hidden="true"><Ico n="share" /></span><div><b>Satu topik, paket lengkap</b><span>Video, cover, thumbnail, dan teks postingan untuk Shorts, Reels, TikTok, dan YouTube.</span></div></li>
              </ul>
              <ul className="apa-facts">
                <li><b>2</b><span>template siap pakai, terang dan gelap</span></li>
                <li><b>4</b><span>platform: Shorts, Reels, TikTok, YouTube</span></li>
                <li><b>1x</b><span>bayar, update gratis untuk pembeli</span></li>
              </ul>
              <p className="kenal-req"><b>Jujur dari awal:</b> kamu butuh langganan Claude berbayar (untuk Claude Code) dan ElevenLabs atau suaramu sendiri. Program gratis lainnya dicek dan dipandu Claude. <a href="#harga">Lihat daftar lengkapnya</a></p>
            </div>
            <div className="kmock rv" aria-label="Contoh alur kerja Fakta Studio di Claude Code">
              <div className="km-bar"><i /><i /><i /><span>Claude Code · fakta-studio</span></div>
              <div className="km-body">
                <p className="km-you"><span>Kamu</span>bikin video short soal kenapa motong bawang bikin nangis</p>
                <ol className="km-steps">
                  {[['Riset ke sumber asli', 'jurnal & situs resmi'], ['Naskah siap rekam', 'tinggal kamu rekam'], ['Subtitle per kata', 'pas sama suaramu'], ['Animasi video 9:16', 'template Terang / Gelap'], ['Cover & thumbnail', 'ikut tema'], ['Teks postingan', 'per platform']].map(([t, d]) => (
                    <li key={t}><Check /><b>{t}</b><small>{d}</small></li>
                  ))}
                </ol>
                <div className="km-out"><span>Siap upload</span><code>video-final.mp4</code><code>cover-reels.jpg</code><code>caption.txt</code></div>
              </div>
            </div>
          </div>
        </section>

        <section className="band hasil" id="hasil">
          <div className="wrap">
            <div className="head center rv">
              <span className="kick">Hasilnya</span>
              <h2>Satu topik jadi Shorts, Reels, TikTok, dan YouTube</h2>
              <p className="lead">Bukan cuma video. Cover, teks postingan, dan sumber faktanya ikut jadi, rapi per platform.</p>
            </div>
            <div className="flow">
              <div className="flow-topic rv"><span>Topik kamu</span><b>Kenapa motong bawang bikin nangis?</b><small>Contoh asli dari paket</small></div>
              <div className="flow-one rv">
                <div className="fp-screen"><img src={m('cover-bawang-terang.jpg')} alt="Cover video pendek 9:16: kenapa motong bawang bikin nangis" width={540} height={960} loading="lazy" /><span className="fp-ratio">9:16</span></div>
                <div className="flow-info">
                  <p className="flow-k">Siap upload ke</p>
                  <ul className="flow-plat">{plats.map(([k, n]) => <li key={k}><PlatIco k={k} />{n}</li>)}</ul>
                  <ul className="flow-get">{['Video 9:16', 'Cover per platform', 'Judul & caption per platform', 'Subtitle'].map((x) => <li key={x}><Check />{x}</li>)}</ul>
                  <q>Kenapa Motong Bawang Bikin Nangis, Tapi Bawang Putih Nggak? #shorts</q>
                  <p className="flow-long"><PlatIco k="yt" /><span><b>Juga ada versi panjang 16:9 untuk YouTube</b>, lengkap dengan thumbnail, judul, deskripsi, dan bab.</span></p>
                </div>
              </div>
            </div>
            <ul className="gets">
              {gets.map(([G, t, d]) => (
                <li className="rv" key={t}>
                  <span className="gets-ico" aria-hidden="true"><G size={20} strokeWidth={1.9} /></span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" id="cara-kerja">
          <div className="wrap">
            <div className="head center rv">
              <h2>Cara bikin video fakta unik, cuma 3 langkah</h2>
              <p className="lead">Kamu ngobrol di Claude Code pakai bahasa sehari-hari. Prompt siap salin sudah ada di paket.</p>
            </div>
            <ol className="steps">
              {steps.map(([t, d, q], i) => (
                <li className="card step rv" key={t}>
                  <span className="num">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <p className="say">{q}</p>
                  <p className="beres"><b>Beresin:</b> {masalah.filter((m) => m[3] === i + 1).map((m) => m[0].replace(/\*/g, '')).join(' · ')}</p>
                </li>
              ))}
            </ol>
            <div className="callout rv">
              <b>Wajib Claude Code, bukan chat biasa.</b>
              <span>Videonya dibuat di komputermu sendiri, jadi Fakta Studio dipakai lewat menu Code di aplikasi Claude Desktop, bukan di chat Claude biasa.</span>
            </div>
          </div>
        </section>

        <section className="band" id="cocok">
          <div className="wrap">
            <div className="head center rv"><h2>Cocok buat siapa?</h2><p className="lead">Buat kamu yang mau bikin konten edukasi rutin tanpa edit video sendiri.</p></div>
            <div className="fit rv">
              <h3 className="fit-h">Cocok buat <span>Butuh konten rutin, waktu terbatas</span></h3>
              <div className="fit-grid">
                {who.map(([t, p, h]) => (
                  <article className="fit-item" key={t}><span className="pdot" aria-hidden="true">{t.charAt(0)}</span><div><h4>{t}</h4><p className="pain">{p}</p><p>{h}</p></div></article>
                ))}
              </div>
              <h3 className="fit-h">Kurang cocok <span>Biar kamu nggak salah beli</span></h3>
              <ul className="fit-no">
                {['Mau edit video rekaman kamera', 'Cari video dari footage AI', 'Cuma punya Claude chat biasa', 'Cari jaminan views atau viral'].map((x) => <li key={x}><span className="xdot" aria-hidden="true">×</span>{x}</li>)}
              </ul>
            </div>
            <div className="center rv" style={{ marginTop: 28 }}><a className="btn pri lg" href="#harga">Ini gue banget, lihat harganya <Arrow /></a></div>
          </div>
        </section>

        <section className="band" id="banding">
          <div className="wrap">
            <div className="head center rv"><h2>Kenapa pakai skill Claude Code Fakta Studio</h2><p className="lead">Yang biasanya kamu kerjain sendiri, sekarang dibantu Claude.</p></div>
            <div className="why">
              {why.map(([ic, t, d, ex], k) => (
                <article className={`wcard rv${k === 0 || k === 4 ? ' hot' : ''}`} key={t}>
                  <div className="wtop"><span className="wico"><Ico n={ic} /></span><span className="wnum">0{k + 1}</span></div>
                  <h3>{t}</h3><p>{d}</p><span className="wex">{ex}</span>
                </article>
              ))}
            </div>
            <div className="why-cta rv">
              <div><b>Siap coba bikin video fakta?</b><span>Lihat isi paket dan harganya, sekali bayar.</span></div>
              <a className="btn lime lg" href="#harga">Lihat harga <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="band tint" id="harga">
          <div className="wrap">
            <div className="head center rv"><h2>Sekali bayar, dipakai terus</h2><p className="lead">Satu paket untuk episode-episode berikutnya. Tanpa langganan bulanan dari kami, dan update-nya gratis.</p></div>
            <div className="tpl rv" id="contoh">
              <div className="tpl-h"><span className="tpl-count">2</span><div><b>Template siap pakai, dan akan bertambah</b><span>Pilih tampilan yang cocok sama channel-mu. Template baru masuk lewat update gratis.</span></div></div>
              <div className="pk">
                <div className="pk-tabs" role="tablist" aria-label="Pilih template">
                  {pilih.map((p, i) => (
                    <button type="button" role="tab" className={`pk-tab pk-${p.id}`} id={`pk-${p.id}`} aria-controls={`pkp-${p.id}`} aria-selected={i === 0} key={p.id}>
                      <span className="pk-sw" aria-hidden="true"><i /><i /><i /></span><b>{p.nama}</b><small>{p.sub}</small>
                    </button>
                  ))}
                </div>
                {pilih.map((p, i) => (
                  <div className={`pk-panel pk-${p.id}`} role="tabpanel" id={`pkp-${p.id}`} aria-labelledby={`pk-${p.id}`} hidden={i !== 0} key={p.id}>
                    <div className={`pk-stage${p.wide ? ' wide' : ''}`}>
                      <p className="pk-count">{p.wide ? 'Contoh video panjang' : `${p.eps.length} contoh video tema ${p.nama}`}<span>{p.wide ? 'Tekan play untuk memutar' : 'Dua-duanya bisa diputar, tekan tombol play'}</span></p>
                      <div className="pk-duo">
                        {p.eps.map(([j, f, po, d]) => (
                          <figure className="pk-vid" key={f}>
                            <div className="tplay">
                              <video src={m(f)} poster={m(po)} playsInline preload="none" aria-label={`Contoh ${p.judul}: ${j}`}></video>
                              <button className="vplay" type="button" aria-label={`Putar: ${j}`}><Play /></button>
                              <span className="vdur">{d}</span>
                            </div>
                            <figcaption>{j}</figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                    <div className="pk-info">
                      <span className="tok">Siap pakai</span>
                      <h3>{p.judul}</h3>
                      <p>{p.desc}</p>
                      <ul className="pk-ciri">{p.ciri.map((c) => <li key={c}><Check />{c}</li>)}</ul>
                      {p.note && <p className="pk-note">{p.note}</p>}
                    </div>
                    {p.thumb && (
                      <div className="pk-art">
                        <p className="pk-count">Cover &amp; thumbnail tema {p.nama}<span>Digambar otomatis oleh Fakta Studio, warnanya ikut tema</span></p>
                        <div className="pk-art-row">
                          <figure className="pk-thumb"><img src={m(`${p.thumb}.jpg`)} alt={`Thumbnail YouTube tema ${p.nama}`} width={960} height={540} loading="lazy" /><figcaption>Thumbnail YouTube 16:9</figcaption></figure>
                          {p.eps.map(([j, , po]) => <figure key={po}><img src={m(po)} alt={`Cover tema ${p.nama}: ${j}`} width={540} height={960} loading="lazy" /><figcaption>Cover: {j}</figcaption></figure>)}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div className="pk-soon"><span className="tsoon">Segera hadir</span><b>Template baru</b><span>Lagi disiapkan. Pembeli dapat gratis lewat update.</span></div>
              </div>
            </div>
            <div className="offer rv">
              <div className="ocard">
                <div className="otags"><span className="tag-lime">Harga perkenalan</span><span className="tag-save">Hemat {rupiah(PRICE_NORMAL - PRICE)}</span></div>
                <p className="oname">Fakta Studio V2, paket lengkap</p>
                <div className="obig" aria-label={`Harga perkenalan ${rupiah(PRICE)}, harga normal ${rupiah(PRICE_NORMAL)}`}><b>{rupiah(PRICE)}</b><s>{rupiah(PRICE_NORMAL)}</s></div>
                <p className="ofine">Sekali bayar · update gratis</p>
                <ul className="inc">{pack.map((x) => <li key={x}><Check />{x}</li>)}</ul>
                <a className="btn lime xl" href={BUY_URL} rel="noopener">{LYNK_URL ? 'Beli sekarang & mulai bikin' : 'Beli lewat WhatsApp'} <Arrow /></a>
                {!LYNK_URL && <p className="ogar">Bayar via transfer, dikonfirmasi manual lewat WhatsApp.</p>}
                <a className="olink" href={WA_URL} rel="noopener">Masih ragu? Tanya dulu via WhatsApp</a>
              </div>
              <div className="need">
                <h3>Yang perlu kamu siapkan</h3>
                <p>Dibayar atau dipasang terpisah. Claude bantu cek komputermu sampai muncul "Siap bikin video".</p>
                {need.map(([g, k, items]) => (
                  <div className={`ngrp ${k}`} key={g}><h4>{g}</h4><ul>{items.map((n) => <li key={n}>{n}</li>)}</ul></div>
                ))}
                <p className="small">Paket gratis ElevenLabs tidak boleh untuk konten komersial. Model Tripo tidak ikut paket.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="faq">
          <div className="wrap faq-grid">
            <div className="faq-l rv">
              <h2>Yang sering ditanyakan</h2>
              <p>Belum terjawab? Tanya langsung, dibalas lewat WhatsApp.</p>
              <a className="btn out" href={WA_URL} rel="noopener">Tanya via WhatsApp <Arrow /></a>
            </div>
            <div className="faq-r">
              <div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
              <details className="lic">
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
          </div>
        </section>

        <section className="band final-wrap">
          <div className="wrap">
            <div className="final rv">
              <div><h2>Siap bikin video fakta pertamamu?</h2><p>Pasang Fakta Studio, biar Claude cek komputermu, lalu ketik topik pertamamu.</p></div>
              <div className="ctas"><a className="btn pri lg" href={BUY_URL} rel="noopener">Dapatkan Fakta Studio <Arrow /></a><a className="btn out lg" href={WA_URL} rel="noopener">Tanya dulu</a></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap fcols">
          <div><Logo /><p>Bikin video fakta unik bareng Claude, dari topik sampai siap upload.</p></div>
          <div><h4>Produk</h4><a href="#contoh">Contoh hasil</a><a href="#cara-kerja">Cara kerja</a><a href="#harga">Harga</a></div>
          <div><h4>Bantuan</h4><a href="#faq">Pertanyaan umum</a><a href="#faq">Catatan lisensi</a></div>
          <div className="fcontact"><h4>Kontak</h4><p className="fwa">WhatsApp <b>{WA_TAMPIL}</b></p><a className="btn pri fwa-btn" href={WA_URL} rel="noopener">Chat WhatsApp <Arrow /></a></div>
        </div>
        <div className="wrap fbot"><span>© 2026 Fakta Studio</span><span>Bukan produk resmi Anthropic, Remotion, ElevenLabs, atau Tripo. YouTube, Instagram, dan TikTok adalah merek milik pemiliknya.</span></div>
      </footer>
      <a className="sticky-buy" href="#harga">Mulai bikin video fakta <Arrow /></a>
      <Interaktif />
    </>
  );
}
