import type { Metadata } from 'next';
import { SITE_URL, BUY_URL, WA_URL, PRICE, SHOW_PREVIEW_NOTE, rupiah } from '../config';
import { TITLE, DESC, DEF, faq } from '../content';
import Interaktif from '../Interaktif';
import Tahap from './Tahap';
import { Check, Arrow, Penawaran, DaftarFaq } from '../blok';
import { meta, Ld, ORG_ID, orgLd, webLd, DIPERBARUI } from '../site';
import { VIDEO, isiVideo } from '../video';
import { Clapperboard, FileAudio, FileText, FileVideo, GraduationCap, Image as ImageIcon, Store, Users, X, type LucideIcon } from 'lucide-react';

const og = `${SITE_URL}/media/og-faktoon.jpg`;
const vid = (name: string, description: string, file: string, poster: string, duration: string, transcript?: string) => ({
  '@context': 'https://schema.org', '@type': 'VideoObject', name, description, transcript, inLanguage: 'id',
  thumbnailUrl: `${SITE_URL}/media/${poster}`, contentUrl: `${SITE_URL}/media/${file}`, uploadDate: '2026-12-09T08:00:00+07:00', duration,
  publisher: { '@id': ORG_ID },
});
const ld = [
  orgLd, webLd,
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/#halaman`, url: `${SITE_URL}/`, name: TITLE, description: DESC, inLanguage: 'id', dateModified: DIPERBARUI, isPartOf: { '@id': `${SITE_URL}/#situs` }, about: { '@id': ORG_ID } },
  {
    '@context': 'https://schema.org', '@type': ['Product', 'SoftwareApplication'], name: 'Faktoon, skill Claude Code untuk video fakta unik', brand: { '@type': 'Brand', name: 'Faktoon' }, manufacturer: { '@id': ORG_ID }, url: `${SITE_URL}/`,
    description: DEF, image: [og, `${SITE_URL}/media/cover-hook-oranye.jpg`, `${SITE_URL}/media/thumb16-larangan-oranye.jpg`],
    applicationCategory: 'MultimediaApplication', operatingSystem: 'Windows, macOS (lewat Claude Code)', inLanguage: 'id',
    category: 'Skill Claude Code untuk video', keywords: 'skill Claude Code, video fakta unik, template video fakta unik, video edukasi AI, Shorts, Reels, TikTok',
    offers: { '@type': 'Offer', price: String(PRICE), priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: `${SITE_URL}/`, seller: { '@id': ORG_ID } },
  },
  { ...vid('Jangan kupas durian pake itu · contoh gaya Geng Faktoon', 'Video animasi komedi 9:16 bersuara, dibuat dengan Faktoon di Claude Code: Budi dua kali gagal kupas durian, sampai tahu kulitnya punya garis sambungan yang tinggal diiris.', 'durian-budi.mp4', 'cover-durian-budi.jpg', 'PT1M10S'), uploadDate: '2026-12-29T08:00:00+07:00' },
  { ...vid('Rice cooker jadi pesawat · contoh gaya Geng Faktoon', 'Video animasi 9:16 bersuara, dibuat dengan Faktoon di Claude Code: mobil rice cooker kejebak macet, lalu dipasangi baling-baling dan sayap sampai bisa terbang.', 'rice-cooker-pesawat.mp4', 'cover-rice-pesawat.jpg', 'PT1M41S'), uploadDate: '2026-12-26T08:00:00+07:00' },
  { ...vid('Rice cooker jadi mobil · contoh gaya Geng Faktoon', 'Video animasi 9:16 bersuara, dibuat dengan Faktoon di Claude Code: rice cooker yang terus naik level sampai jadi mobil uap.', 'rice-cooker-mobil.mp4', 'cover-rice-cooker.jpg', 'PT2M'), uploadDate: '2026-12-25T08:00:00+07:00' },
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
  { file: 'durian-budi.mp4', src: '/media/durian-budi.mp4', poster: '/media/cover-durian-budi.webp', judul: 'Jangan kupas durian pake itu!', gaya: 'Geng', durasi: '70 detik' },
  { file: 'rice-cooker-pesawat.mp4', src: '/media/rice-cooker-pesawat.mp4', poster: '/media/cover-rice-pesawat.webp', judul: 'Rice cooker jadi pesawat?', gaya: 'Geng', durasi: '1 menit 41 detik' },
  { file: 'rice-cooker-mobil.mp4', src: '/media/rice-cooker-mobil.mp4', poster: '/media/cover-rice-cooker.webp', judul: 'Rice cooker jadi mobil?', gaya: 'Geng', durasi: '2 menit' },
  { file: 'begadang.mp4', src: '/media/begadang-hemat.mp4', poster: '/media/cover-begadang.webp', judul: 'Begadang bikin otak lemot?', gaya: 'Kartun', durasi: '70 detik' },
  { file: 'spons.mp4', src: '/media/spons.mp4', poster: '/media/cover-spons.webp', judul: 'Spons dimikrowave, lebih bersih?', gaya: 'Terang', durasi: '54 detik' },
  ...pilih.filter((p) => p.id !== 'gelap').flatMap((p) => p.eps.map(([judul, file, poster, durasi]) => ({ file, src: m(file), poster: m(poster), judul: judul.replace(' (tema Terang)', ''), gaya: p.nama, durasi, wide: p.wide }))),
];
const Play = () => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>;

// dua skill di paket: [nama, inti, kelas gambar, gambar, spesifikasi]
const skill: [string, string, string, [string, string][], [string, string][]][] = [
  ['Faktoon Kartun', 'Tokoh kartun bergerak dalam cerita. Gaya Geng memakai tokoh milikmu sendiri: pilih satu dari tiga geng, lalu beri nama.', 'geng',
    [['/media/geng-2.webp', 'Tiga tokoh gaya Geng: pria berkacamata, perempuan berhijab, dan pria bertopi rajut']],
    [['Gaya', 'Geng, Kartun, Presenter'], ['Topik', 'Kebiasaan, kesehatan, cerita sehari-hari'], ['Panjang', 'Sampai 3 menit (Presenter di bawah 1 menit)'], ['Suara', 'Google AI, ElevenLabs, atau rekaman (Presenter: ElevenLabs)']]],
  ['Faktoon Ilustrasi', 'Satu benda jadi bintangnya, datanya muncul di kartu. Pas buat menjelaskan kenapa sesuatu bisa terjadi.', 'ilus',
    [['/media/cover-otak-kosong.webp', 'Cover video Kenapa otak bisa tiba-tiba kosong'], ['/media/cover-hook-oranye.webp', 'Cover video Kenapa motong bawang bikin nangis'], ['/media/cover-air-fryer.webp', 'Cover video Jangan rebus sabun di air fryer']],
    [['Gaya', 'Terang dan Gelap'], ['Topik', 'Benda rumah tangga, psikologi, sains ringan'], ['Panjang', 'Di bawah 1 menit, plus video panjang YouTube 16:9'], ['Suara', 'ElevenLabs atau rekaman']]],
];
const who: [LucideIcon, string, string][] = [
  [Clapperboard, 'Kreator edukasi', 'Ide banyak, waktu produksi sedikit. Kamu fokus ke topik dan suara.'],
  [GraduationCap, 'Guru dan dosen', 'Materi pelajaran jadi video pendek, tanpa belajar software edit.'],
  [Store, 'UMKM dan brand', 'Konten edukasi rutin seputar bidangmu, gayanya konsisten.'],
  [Users, 'Agensi dan admin sosmed', 'Satu topik langsung jadi paket posting untuk tiap platform.'],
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

export default function Page() {
  return (
    <>
      <Ld data={ld} />
      <link rel="preload" as="image" href="/media/cover-begadang.webp" fetchPriority="high" />
      {SHOW_PREVIEW_NOTE && <div className="preview">Pratinjau: tombol beli dan WhatsApp masih memakai link sementara.</div>}

      <main id="isi">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="h-head">
              <h1>Ketik satu topik, jadi <mark>video fakta siap upload.</mark></h1>
              <p className="lead"><span className="lead-panjang">Paket skill untuk Claude Code. Claude mencari sumbernya, menulis naskah, lalu membuat animasi, subtitle, dan cover. Kamu pilih gayanya, siapkan suara, dan cek hasilnya.</span><span className="lead-pendek">Claude yang riset, menulis naskah, dan membuat videonya. Kamu tinggal cek.</span></p>
            </div>
            <div className="h-media">
              <p className="h-ketik"><span>bikin video kartun soal begadang</span><i aria-hidden="true"><Arrow /></i></p>
              <div className="h-layar">
                <img className="h-sisi kiri" src="/media/cover-spons.webp" alt="" width="270" height="480" />
                <img className="h-sisi kanan" src="/media/cover-hook-oranye.webp" alt="" width="270" height="480" />
                <div className="h-hp">
                  <video className="auto" src="/media/begadang-hemat.mp4" poster="/media/cover-begadang.webp" muted loop playsInline preload="metadata" aria-label="Contoh hasil: video kartun 70 detik soal begadang dan otak"></video>
                  <button className="snd" type="button">Nyalakan suara</button>
                </div>
              </div>
            </div>
            <div className="h-cta">
              <a className="btn nyala lg" href="#harga">Ambil Faktoon {rupiah(PRICE)}</a>
              <a className="h-link" href="#contoh">Tonton contoh video</a>
              <p className="h-note">Sekali bayar, update gratis. Belum termasuk langganan Claude dan biaya suara.</p>
            </div>
          </div>
        </section>

        <section className="band" id="dua-skill">
          <div className="wrap">
            <div className="head center rv">
              <h2>Isi paketnya: dua skill, dua cara bercerita</h2>
              <p className="lead">Faktoon Kartun buat video yang bercerita, Faktoon Ilustrasi buat video yang menjelaskan. Sekali beli dapat dua-duanya.</p>
            </div>
            <div className="pk">
              {skill.map(([n, d, k, g, sp]) => (
                <article className={`pk-kartu ${k} rv`} key={n}>
                  <div className="pk-gbr">{g.map(([src, alt]) => <img key={src} src={src} alt={alt} width={k === 'geng' ? 648 : 270} height={k === 'geng' ? 420 : 480} loading="lazy" decoding="async" />)}</div>
                  <div className="pk-isi">
                    <h3>{n}</h3>
                    <p>{d}</p>
                    <dl>{sp.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
                  </div>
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
            <div className="head center rv">
              <h2>Satu video, enam pekerjaan. <span>Biar Claude yang beresin.</span></h2>
              <p className="lead">Riset, naskah, subtitle, animasi, cover, sampai caption. Itu yang bikin satu video fakta bisa makan waktu seharian.</p>
            </div>
            <Tahap />
            <p className="kj-akhir rv"><b>Tugasmu tinggal tiga:</b> pilih topik, siapkan suara, cek hasilnya.</p>
          </div>
        </section>

        <section className="band sol" id="apa-itu">
          <div className="wrap sol-in">
            <div className="sol-t rv">
              <h2>Faktoon itu tim produksi video di dalam Claude</h2>
              <p className="lead">Faktoon adalah paket dua skill untuk Claude Code. Setelah dipasang, Claude tahu cara bikin video fakta dari riset sampai siap upload. Kamu cukup ngobrol pakai bahasa sehari-hari.</p>
              <p className="sol-req"><b>Yang kamu butuhkan:</b> langganan Claude berbayar dan suara (rekaman sendiri atau AI). <a href="#harga">Lihat daftar lengkapnya</a></p>
            </div>
            <div className="chat rv" role="img" aria-label="Contoh percakapan: kamu mengetik topik, Claude memberi naskah bersumber, kamu mengirim suara, lalu Claude mengirim video, cover, dan caption.">
              <p className="ch-aku">bikin video soal kenapa motong bawang bikin nangis</p>
              <div className="ch-dia"><b>Naskahnya siap, faktanya dari 3 sumber.</b><ul><li>Imai dkk., Nature (2002)</li><li>Wu dkk., Cornell University (2025)</li><li>University of Wisconsin–Madison</li></ul></div>
              <p className="ch-aku">oke, ini suaranya <span><FileAudio size={16} aria-hidden="true" />suara.mp3</span></p>
              <div className="ch-dia ch-hasil">
                <img src="/media/cover-hook-oranye.webp" alt="" width="270" height="480" loading="lazy" decoding="async" />
                <div><b>Videonya jadi, siap upload.</b><ul><li><FileVideo size={18} aria-hidden="true" />Video 9:16</li><li><ImageIcon size={18} aria-hidden="true" />Cover</li><li><FileText size={18} aria-hidden="true" />Caption</li></ul></div>
              </div>
            </div>
          </div>
        </section>

        <section className="band hasil" id="hasil">
          <div className="wrap">
            <div className="head center rv">
              <span className="kick">Lihat cara kerjanya</span>
              <h2>Dari satu topik sampai siap upload, semenit paham</h2>
              <p className="lead">Tekan play, suaranya ikut menjelaskan. Mau versi tulisannya? Baca <a href="/cara-bikin-video-fakta-ai">cara bikin video fakta pakai AI</a>.</p>
            </div>
            <div className="demo rv">
              <div className="tplay">
                <video src="/media/cara-kerja.mp4?v=4" poster="/media/cara-kerja.webp?v=4" playsInline preload="none" aria-label="Video penjelasan cara kerja Faktoon"></video>
                <button className="vplay" type="button" aria-label="Putar video cara kerja"><Play /></button>
                <span className="vdur">56 detik</span>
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
            <div className="head center rv"><h2>Faktoon cocok buat siapa?</h2><p className="lead">Buat yang mau rutin bikin konten edukasi, tapi nggak punya waktu mengedit.</p></div>
            <ul className="ck rv">
              {who.map(([I, t, d]) => <li key={t}><I size={30} strokeWidth={2} aria-hidden="true" /><div><h3>{t}</h3><p>{d}</p></div></li>)}
            </ul>
            <div className="ck-no rv">
              <h3>Jangan beli dulu kalau kamu</h3>
              <ul>
                {['Mau mengedit rekaman kamera', 'Cari video dari footage AI', 'Cuma pakai Claude chat biasa', 'Cari jaminan views atau viral'].map((x) => <li key={x}><X size={18} strokeWidth={3} aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="band tint" id="banding">
          <div className="wrap">
            <div className="head center rv"><h2>Kenapa pakai Faktoon?</h2><p className="lead">Lima hal yang langsung kerasa dari video pertama.</p></div>
            <div className="bn">
              <article className="bn-sumber rv">
                <div><h3>Faktanya ada sumbernya</h3><p>Dicek ke sumber asli. Yang belum pasti ditandai, jadi kamu tahu mana yang perlu dicek ulang.</p></div>
                <blockquote>Bawang putih jarang bikin nangis karena nggak punya enzim kedua.<cite>Imai dkk., Nature (2002)</cite></blockquote>
              </article>
              <article className="bn-gaya rv">
                <div><h3>Empat gaya video</h3><p>Geng, Kartun, Presenter, dan Ilustrasi. Pilih sesuai topiknya.</p></div>
                <div className="bn-foto"><img src="/media/cover-scroll-terang.webp" alt="Contoh gaya Ilustrasi tema Terang" width="270" height="480" loading="lazy" decoding="async" /><img src="/media/cover-begadang.webp" alt="Contoh gaya Kartun" width="270" height="480" loading="lazy" decoding="async" /><img src="/media/cover-scroll-gelap.webp" alt="Contoh gaya Ilustrasi tema Gelap" width="270" height="480" loading="lazy" decoding="async" /></div>
              </article>
              <article className="rv"><h3>Revisi lewat chat</h3><p>Yang diubah cuma bagian yang kamu minta.</p><p className="ch-aku">judulnya ganti kuning ya</p></article>
              <article className="rv"><h3>Satu topik, semua platform</h3><p>Cover dan teks postingan ikut disiapkan.</p><ul className="bn-plat">{plats.map(([k, n]) => <li key={k}><PlatIco k={k} />{n}</li>)}</ul></article>
              <article className="bn-bayar rv"><h3>Sekali bayar, update gratis</h3><p>Tanpa langganan bulanan dari kami.</p><a className="btn" href="#harga">Lihat harganya <Arrow /></a></article>
            </div>
          </div>
        </section>

        <section className="band harga" id="harga">
          <div className="wrap">
            <div className="head center rv"><h2>Bayar sekali. <span>Bikin video fakta seterusnya.</span></h2></div>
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
