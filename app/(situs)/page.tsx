import type { Metadata } from 'next';
import { SITE_URL, BUY_URL, WA_URL, PRICE, SHOW_PREVIEW_NOTE, rupiah } from '../config';
import { TITLE, DESC, DEF, faq } from '../content';
import Interaktif from '../Interaktif';
import { Check, Arrow, Penawaran, DaftarFaq } from '../blok';
import { meta, Ld, ORG_ID, orgLd, webLd } from '../site';
import { VIDEO, isiVideo } from '../video';
import { BadgeCheck, Clapperboard, Image as ImageIcon, PenLine, type LucideIcon } from 'lucide-react';

const og = `${SITE_URL}/media/og-hook.jpg`;
const vid = (name: string, description: string, file: string, poster: string, duration: string, transcript: string) => ({
  '@context': 'https://schema.org', '@type': 'VideoObject', name, description, transcript, inLanguage: 'id',
  thumbnailUrl: `${SITE_URL}/media/${poster}`, contentUrl: `${SITE_URL}/media/${file}`, uploadDate: '2026-12-09T08:00:00+07:00', duration,
  publisher: { '@id': ORG_ID },
});
const ld = [
  orgLd, webLd,
  {
    '@context': 'https://schema.org', '@type': ['Product', 'SoftwareApplication'], name: 'Faktoon, skill Claude Code untuk video fakta unik', brand: { '@type': 'Brand', name: 'Faktoon' }, manufacturer: { '@id': ORG_ID }, url: `${SITE_URL}/`,
    description: DEF, image: [og, `${SITE_URL}/media/cover-hook-oranye.jpg`, `${SITE_URL}/media/thumb16-larangan-oranye.jpg`],
    applicationCategory: 'MultimediaApplication', operatingSystem: 'Windows, macOS, Linux (lewat Claude Code)', inLanguage: 'id',
    category: 'Skill Claude Code untuk video', keywords: 'skill Claude Code, video fakta unik, template video fakta unik, video edukasi AI, Shorts, Reels, TikTok',
    offers: { '@type': 'Offer', price: String(PRICE), priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: `${SITE_URL}/`, seller: { '@id': ORG_ID } },
  },
  { ...vid('Begadang dan otak · contoh gaya kartun Faktoon', 'Video kartun 9:16 bersuara, dibuat dengan Faktoon di Claude Code.', 'begadang-hemat.mp4', 'cover-begadang.jpg', 'PT1M10S',
    'Bangun jam 6, jam 11 malam masih scroll? Di sebagian tes, melek 17 jam hasilnya setara habis minum alkohol. Otak bisa microsleep tanpa kamu sadari. Tidur minimal 7 jam, dan kalau ngantuk di jalan, minggir dulu.'), uploadDate: '2026-12-22T08:00:00+07:00' },
  ...VIDEO.filter((v) => !/gelap/i.test(v.url)).map((v) => vid(`${v.judul} · contoh Faktoon template ${v.tema}`, `${v.format}, dibuat dengan Faktoon dan Claude Code. ${v.adegan.map((a) => a.replace(/^\d+:\d+ /, '')).join(' ')}`, v.url, v.poster, v.iso, v.transkrip)),
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

export const metadata: Metadata = meta({ title: TITLE, description: DESC, path: '/', absolut: true });

// Versi hemat untuk tampil di halaman (asli tetap disimpan, JSON-LD & og tetap pakai .jpg):
// gambar .jpg -> .webp, video contoh -> *-hemat.mp4 (dikompres ulang, kemiripan >99%).
const m = (f: string) => '/media/' + f.replace(/\.jpg$/, '.webp').replace(/^(bawang|short-terang-suara|short-gelap-suara|bawang-gelap-suara|otak-kosong|air-fryer)\.mp4$/, '$1-hemat.mp4');
// pemilih template di bagian harga: [judul episode, file video, poster, label durasi]
type Ep = [string, string, string, string];
const pilih: { id: string; nama: string; sub: string; judul: string; desc: string; ciri: string[]; eps: Ep[]; note?: string; thumb?: string; wide?: boolean }[] = [
  { id: 'terang', nama: 'Terang', sub: '4 contoh video · 9:16', judul: 'Template Terang', thumb: 'thumb16-larangan-oranye', desc: 'Bersih dan cerah, cocok buat edukasi santai.',
    ciri: ['Ilustrasi flat: meja, kamar, HP di tangan', 'Judul kiri atas, satu kata berwarna', 'Kartu putih untuk data dan sumber', 'Subtitle dengan sorotan kuning', 'Contoh terbaru: sudut kamera berganti dan ruangan berpalet'],
    eps: [['Kenapa susah berhenti scroll?', 'short-terang-suara.mp4', 'cover-scroll-terang.jpg', '58 detik'], ['Kenapa motong bawang bikin nangis?', 'bawang.mp4', 'cover-hook-oranye.jpg', '45 detik'], ['Kenapa otak bisa tiba-tiba kosong?', 'otak-kosong.mp4', 'cover-otak-kosong.jpg', '50 detik'], ['Jangan rebus sabun di air fryer', 'air-fryer.mp4', 'cover-air-fryer.jpg', '55 detik']],
    note: 'Empat contoh episode siap pakai: Scroll dan Bawang, plus Otak Kosong dan Air Fryer yang dibuat dengan kamera berganti sudut dan latar ruangan berpalet. Ini contoh hasil, bukan jaminan jumlah penonton.' },
  { id: 'gelap', nama: 'Gelap', sub: '2 contoh video · 9:16', judul: 'Template Gelap', thumb: 'thumb16-banding-gelap', desc: 'Kontras dan dramatis, cocok buat fakta yang bikin kaget.',
    ciri: ['Latar gelap dengan cahaya oranye dan biru', 'Judul di tengah, masuk bergantian kiri-kanan', 'Transisi geser cepat dengan blur', 'Subtitle putih tebal, kata penting kuning'],
    eps: [['Kenapa susah berhenti scroll?', 'short-gelap-suara.mp4', 'cover-scroll-gelap.jpg', '58 detik'], ['Kenapa motong bawang bikin nangis?', 'bawang-gelap-suara.mp4', 'cover-hook-tosca.jpg', '45 detik']],
    note: 'Dua naskahnya sama dengan contoh Terang, jadi bedanya kelihatan jelas.' },
  { id: 'panjang', nama: 'Video panjang', sub: 'YouTube · 16:9', judul: 'Video panjang YouTube', desc: 'Topik yang sama dibuat versi lengkap 16:9, dibagi per bagian.',
    ciri: ['Format 16:9 untuk YouTube', 'Dibagi 8 bagian dengan judul bab', 'Ikut tema Terang atau Gelap', 'Thumbnail YouTube ikut dibuat'],
    eps: [['Kenapa motong bawang bikin nangis? (tema Terang)', 'panjang.mp4', 'panjang-poster-awal.jpg', '4 menit 42 detik']], wide: true },
];
type Kartu = { file: string; src: string; poster: string; judul: string; gaya: string; durasi: string; wide?: boolean };
const galeri: Kartu[] = [
  { file: 'lagu-nyangkut.mp4', src: '/media/lagu-nyangkut-hemat.mp4', poster: '/media/cover-lagu-nyangkut.webp', judul: 'Siapa yang muter lagu di kepala kamu?', gaya: 'Geng', durasi: '58 detik' },
  { file: 'begadang.mp4', src: '/media/begadang-hemat.mp4', poster: '/media/cover-begadang.webp', judul: 'Begadang bikin otak lemot?', gaya: 'Kartun', durasi: '70 detik' },
  { file: 'spons.mp4', src: '/media/spons.mp4', poster: '/media/cover-spons.webp', judul: 'Spons dimikrowave, lebih bersih?', gaya: 'Terang', durasi: '54 detik' },
  ...pilih.filter((p) => p.id !== 'gelap').flatMap((p) => p.eps.map(([judul, file, poster, durasi]) => ({ file, src: m(file), poster: m(poster), judul: judul.replace(' (tema Terang)', ''), gaya: p.nama, durasi, wide: p.wide }))),
];
const Play = () => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>;

// masalah pembeli -> langkah Faktoon yang membereskannya: [judul (*kata* disorot), keluhan, solusi, langkah]
const masalah: [string, string, string, number][] = [
  ['Riset lama, takut *salah*', 'Cari fakta ke sana-sini, terus masih ragu: ini beneran atau cuma katanya?', 'Claude riset ke sumber asli. Yang belum pasti ditandai, jadi kamu tahu mana yang perlu dicek ulang.', 1],
  ['Bingung nyusun *naskah*', 'Faktanya sudah ada, tapi merangkainya jadi cerita singkat yang enak didengar itu susah.', 'Claude kasih naskah yang siap dijadikan suara.', 1],
  ['*Subtitle* dipasang satu-satu', 'Habis bikin suara, masih harus pasang subtitle kata per kata biar pas sama suaranya.', 'Subtitle per kata disusun otomatis mengikuti suaranya.', 2],
  ['Harus jago *edit video*', 'Animasi dan editing butuh software dan skill yang belajarnya lama.', 'Animasi digambar otomatis. Kamu nggak perlu buka software edit.', 2],
  ['*Cover & caption* tiap platform', 'Video jadi pun belum selesai: masih harus bikin cover, thumbnail, dan caption untuk tiap platform.', 'Cover, thumbnail, dan teks postingan ikut jadi, dipisah per platform.', 3],
  ['Tampilan *beda-beda* tiap episode', 'Karena dikerjain manual, gaya video sering berubah dan susah dijaga tetap sama.', 'Tokoh dan gayanya kamu pilih sekali, Claude yang menjaga tampilannya rapi. Revisi cukup lewat chat.', 3],
];
const steps: [string, string, string][] = [
  ['Ketik topik', 'Sebut topik dan gayanya. Claude riset ke sumber asli, lalu kasih naskah.', '"bikin video kartun soal begadang"'],
  ['Siapkan suara', 'ElevenLabs atau suaramu sendiri. Di Faktoon Kartun bisa juga suara Google AI. Subtitle, animasi, dan cover disusun otomatis.', '"ini mp3-nya, lanjut"'],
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
  ['pal', 'Empat gaya video', 'Bercerita atau menjelaskan, pilih per topik.', 'Geng, Kartun, Presenter, Ilustrasi'],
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
      <Ld data={ld} />
      {SHOW_PREVIEW_NOTE && <div className="preview">Pratinjau: tombol beli dan WhatsApp masih memakai link sementara.</div>}

      <main id="isi">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="h-head">
              <span className="h-kick">Tanpa skill edit video</span>
              <h1>Ketik satu topik, jadi <mark>video fakta siap upload.</mark></h1>
              <p className="lead"><span className="lead-panjang">Paket skill untuk Claude Code. Claude mencari sumbernya, menulis naskah, lalu membuat animasi, subtitle, dan cover. Kamu pilih gayanya, siapkan suara, dan cek hasilnya.</span><span className="lead-pendek">Claude yang riset, menulis naskah, dan membuat videonya. Kamu tinggal cek.</span></p>
            </div>
            <div className="h-media">
              <div className="dev ph ph-main">
                <video className="auto" src="/media/begadang-hemat.mp4" poster="/media/cover-begadang.webp" muted loop playsInline preload="metadata" aria-label="Contoh hasil: video kartun 70 detik soal begadang dan otak"></video>
                <button className="snd" type="button">Nyalakan suara</button>
              </div>
              <span className="h-float f1" aria-hidden="true"><Check />Riset bersumber</span>
              <span className="h-float f2" aria-hidden="true"><Check />Subtitle per kata</span>
              <span className="h-float f3" aria-hidden="true"><Check />Cover &amp; caption</span>
              <span className="h-cap">Contoh asli · 70 detik</span>
            </div>
            <ul className="h-ticks">
              <li><Check />Riset bersumber</li>
              <li><Check />Geng kartun sendiri</li>
              <li><Check />Sekali bayar</li>
              <li><Check />Update gratis</li>
            </ul>
            <div className="h-cta">
              <a className="btn pri lg" href="#hasil">Lihat cara kerjanya <Arrow /></a>
              <a className="h-link" href="#contoh">Lihat contoh hasil ↓</a>
              <p className="h-note">Sekali bayar, bukan langganan. Belum termasuk langganan Claude dan biaya suara, dibayar terpisah ke penyedianya.</p>
            </div>
          </div>
        </section>

        <section className="band" id="dua-skill">
          <div className="wrap">
            <div className="head center rv">
              <span className="kick">Isi paketnya</span>
              <h2>Satu paket, dua skill. Bedanya apa?</h2>
              <p className="lead">Dua-duanya dari satu topik sampai video jadi. Yang beda cara videonya bercerita, jadi kamu pilih sesuai topiknya.</p>
            </div>
            <div className="duo rv">
              {([
                ['Faktoon Kartun', 'Video yang bercerita', 'Tokoh kartun bergerak dalam adegan sesuai topik. Baru: gaya Geng, dengan tokoh kartun punyamu sendiri.',
                  ['Tiga gaya: Geng, Kartun, dan Presenter', 'Cocok: kebiasaan, kesehatan, cerita sehari-hari', 'Geng dan Kartun sampai 3 menit, Presenter di bawah 1 menit', 'Suara: Google AI, ElevenLabs, atau rekaman (presenter: ElevenLabs)'], 'begadang bikin otak lemot'],
                ['Faktoon Ilustrasi', 'Video yang menjelaskan', 'Satu benda jadi bintang di latar ruangan, datanya muncul di kartu. Ada tema Terang dan Gelap.',
                  ['Cocok: benda rumah tangga, psikologi, sains ringan', 'Di bawah 1 menit, plus video panjang YouTube 16:9', 'Suara: ElevenLabs atau rekaman'], 'kenapa motong bawang bikin nangis'],
              ] as [string, string, string, string[], string][]).map(([n, j, d, poin, contoh]) => (
                <article className="card" key={n}>
                  <span className="kick">{n}</span>
                  <h3>{j}</h3>
                  <p>{d}</p>
                  <ul>{poin.map((x) => <li key={x}><Check />{x}</li>)}</ul>
                  <p className="duo-ex">Contoh topik: &quot;{contoh}&quot;</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band tint" id="contoh">
          <div className="wrap">
            <div className="head center rv">
              <span className="kick">Galeri</span>
              <h2>Contoh video jadi</h2>
              <p className="lead">Tekan play untuk memutar. Ini contoh hasil, bukan jaminan jumlah penonton.</p>
            </div>
            <div className="galeri rv">
              {galeri.map((g) => (
                <figure className={g.wide ? 'lebar' : undefined} key={g.file}>
                  <div className="tplay">
                    <video src={g.src} poster={g.poster} playsInline preload="none" aria-label={`Contoh ${g.gaya}: ${g.judul}`}></video>
                    <button className="vplay" type="button" aria-label={`Putar: ${g.judul}`}><Play /></button>
                    <span className="vdur">{g.durasi}</span>
                  </div>
                  <figcaption>{g.judul}</figcaption>
                </figure>
              ))}
            </div>
            <details className="galeri-teks">
              <summary>Isi video dalam teks: adegan, sumber, dan transkrip</summary>
              {galeri.map((g) => {
                const v = isiVideo(g.file);
                if (!v) return null;
                return (
                  <details key={g.file}>
                    <summary>{g.judul} · {v.durasi}</summary>
                    <p><b>Adegan</b></p>
                    <ul>{v.adegan.map((a) => <li key={a}>{a}</li>)}</ul>
                    <p><b>Sumber yang ditulis di video</b></p>
                    <ul>{v.sumber.map((x) => <li key={x}>{x}</li>)}</ul>
                    {v.catatan && <p>{v.catatan}</p>}
                    <p><b>Transkrip suara</b></p>
                    <p>{v.transkrip}</p>
                  </details>
                );
              })}
            </details>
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
                      <p className="mas-sol"><Arrow /><span><b>Di paket ini:</b> {sol} <em>Langkah {l}</em></span></p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bridge rv">
              <div><b>Paket Faktoon merapikan semua itu dalam satu alur.</b><span>Kamu pilih topik dan siapkan suara, sisanya dikerjakan Claude. Kamu tinggal ngecek.</span></div>
              <ol className="bridge-steps">{steps.map(([t], i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
              <a className="btn lime lg" href="#apa-itu">Kenalan sama solusinya <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="band kenal" id="apa-itu">
          <div className="wrap kenal-in">
            <div className="kenal-l rv">
              <span className="kick">Solusinya</span>
              <h2>Paket Faktoon: <mark>tim produksi video fakta</mark> di dalam Claude</h2>
              <p className="kenal-def">Isinya <b>dua skill untuk Claude Code</b>, Faktoon Kartun (termasuk gaya Geng) dan Faktoon Ilustrasi. Gampangnya, skill itu buku resep plus perkakas: Claude jadi tahu persis cara bikin video fakta, dari riset sampai siap upload.</p>
              <ul className="kenal-pts">
                <li><span className="kp-ico" aria-hidden="true"><Ico n="chat" /></span><div><b>Kamu ngobrol, Claude ngerjain</b><span>Ketik topik pakai bahasa sehari-hari. Nggak perlu ngoding, nggak perlu buka software edit.</span></div></li>
                <li><span className="kp-ico" aria-hidden="true"><Ico n="src" /></span><div><b>Faktanya ada sumbernya</b><span>Tiap fakta dicek ke sumber asli. Yang belum pasti ditandai.</span></div></li>
                <li><span className="kp-ico" aria-hidden="true"><Ico n="share" /></span><div><b>Satu topik, paket lengkap</b><span>Video, cover, thumbnail, dan teks postingan untuk Shorts, Reels, TikTok, dan YouTube.</span></div></li>
              </ul>
              <ul className="apa-facts">
                <li><b>2</b><span>skill: video bercerita dan video menjelaskan</span></li>
                <li><b>4</b><span>platform: Shorts, Reels, TikTok, YouTube</span></li>
                <li><b>1x</b><span>bayar, update gratis untuk pembeli</span></li>
              </ul>
              <p className="kenal-req"><b>Jujur dari awal:</b> kamu butuh langganan Claude berbayar (untuk Claude Code) dan suara (ElevenLabs atau rekaman sendiri, Faktoon Kartun bisa juga API Key Google). Program gratis lainnya dicek dan dipandu Claude. <a href="#harga">Lihat daftar lengkapnya</a></p>
            </div>
            <div className="kmock rv" aria-label="Contoh alur kerja di Claude Code">
              <div className="km-bar"><i /><i /><i /><span>Claude Code · faktoon</span></div>
              <div className="km-body">
                <p className="km-you"><span>Kamu</span>bikin video short soal kenapa motong bawang bikin nangis</p>
                <ol className="km-steps">
                  {[['Riset ke sumber asli', 'jurnal & situs resmi'], ['Naskah siap', 'tinggal jadiin suara'], ['Subtitle per kata', 'pas sama suaramu'], ['Animasi video 9:16', 'geng, kartun, atau ilustrasi'], ['Cover & thumbnail', 'ikut tema'], ['Teks postingan', 'per platform']].map(([t, d]) => (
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
              <span className="kick">Lihat cara kerjanya</span>
              <h2>Dari satu topik sampai siap upload, 30 detik paham</h2>
              <p className="lead">Tekan play, suaranya ikut menjelaskan.</p>
            </div>
            <div className="demo rv">
              <div className="tplay">
                <video src="/media/cara-kerja.mp4?v=3" poster="/media/cara-kerja.webp?v=3" playsInline preload="none" aria-label="Video penjelasan cara kerja Faktoon"></video>
                <button className="vplay" type="button" aria-label="Putar video cara kerja"><Play /></button>
                <span className="vdur">32 detik</span>
              </div>
              <ol className="demo-langkah">
                {[['Ketik topik', 'Sebut topik dan gaya videonya di Claude Code.'], ['Baca naskah, isi suara', 'Claude riset dan menulis naskah. Kamu cek, lalu buat suaranya.'], ['Cek hasil', 'Animasi, subtitle, cover, dan caption disusun. Ada yang kurang, tinggal bilang.'], ['Upload', 'Hasilnya siap untuk Shorts, Reels, dan TikTok.']].map(([t, d], i) => (
                  <li key={t}><span>{i + 1}</span><div><b>{t}</b><p>{d}</p></div></li>
                ))}
              </ol>
            </div>
            <div className="callout rv">
              <b>Wajib Claude Code, bukan chat biasa.</b>
              <span>Videonya dibuat di komputermu sendiri, jadi kedua skill dipakai lewat menu Code di aplikasi Claude Desktop, bukan di chat Claude biasa.</span>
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
            <div className="head center rv"><h2>Kenapa pakai paket skill ini</h2><p className="lead">Yang biasanya kamu kerjain sendiri, sekarang dibantu Claude.</p></div>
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
            <div className="head center rv"><h2>Semua yang kamu butuhin buat video fakta pertamamu.</h2><p className="lead">Satu paket, sekali bayar. Tanpa langganan dari kami, update-nya gratis.</p></div>
            <Penawaran rv=" rv" />
          </div>
        </section>

        <section className="band" id="faq">
          <div className="wrap faq-grid">
            <div className="faq-l rv">
              <h2>Yang sering ditanyakan</h2>
              <p>Belum terjawab? Tanya langsung, dibalas lewat WhatsApp.</p>
              <a className="btn out" href={WA_URL} rel="noopener">Tanya via WhatsApp <Arrow /></a>
            </div>
            <DaftarFaq />
          </div>
        </section>

        <section className="band final-wrap">
          <div className="wrap">
            <div className="final rv">
              <div><h2>Siap bikin video fakta pertamamu?</h2><p>Pasang skill-nya, biar Claude cek komputermu, lalu ketik topik pertamamu.</p></div>
              <div className="ctas"><a className="btn pri lg" href={BUY_URL} rel="noopener">Beli paket <Arrow /></a><a className="btn out lg" href={WA_URL} rel="noopener">Tanya dulu</a></div>
            </div>
          </div>
        </section>
      </main>

      <a className="sticky-buy" href="#harga">Mulai bikin video fakta <Arrow /></a>
      <a className="ke-atas" href="#isi" aria-label="Kembali ke atas">↑</a>
      <Interaktif />
    </>
  );
}
