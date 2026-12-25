import Link from 'next/link';
import Crumb from '../Crumb';
import { Arrow } from '../../blok';
import { PRICE, SITE_URL, rupiah } from '../../config';
import { DIPERBARUI, Ld, ORG_ID, meta } from '../../site';

// Artikel panduan: menjawab pencarian umum "cara bikin video fakta pakai AI". Jawaban singkat dulu, detail menyusul.
const PATH = '/cara-bikin-video-fakta-ai';
const TITLE = 'Cara Bikin Video Fakta Unik Pakai AI, dari Topik sampai Upload';
const DESC = 'Cara bikin video fakta unik pakai AI dalam 6 langkah: pilih topik, cek sumber, tulis naskah, isi suara, buat animasi, lalu siapkan cover dan caption.';
export const metadata = { ...meta({ title: TITLE, description: DESC, path: PATH }), title: { absolute: TITLE } };

const JAWAB = 'pilih satu pertanyaan yang bikin penasaran, cek faktanya ke sumber asli, tulis naskah pendek, isi suara, buat animasi dan subtitle, lalu siapkan cover dan caption. AI bisa mengerjakan riset, naskah, dan animasinya, tapi kamu tetap perlu mengecek fakta sebelum upload.';
const langkah: [string, string][] = [
  ['Pilih satu pertanyaan, bukan satu tema', '"Bawang" itu tema. "Kenapa motong bawang bikin nangis?" itu pertanyaan, dan orang mau menunggu jawabannya. Mulai dari kebiasaan sehari-hari yang semua orang pernah alami.'],
  ['Cek faktanya ke sumber asli', 'Cari jurnal, lembaga resmi, atau buku, bukan cuma video lain. Minta AI menyebutkan sumbernya, lalu buka sendiri. Kalau sumbernya tidak ketemu, jangan dipakai.'],
  ['Tulis naskah yang langsung masuk', 'Kalimat pertama berisi pertanyaan atau kejadian, tanpa salam pembuka. Satu video cukup satu jawaban. Baca keras-keras, lalu pangkas kalimat yang bikin kamu kehabisan napas.'],
  ['Isi suaranya', 'Rekam sendiri pakai HP di ruangan sepi, atau pakai suara AI. Kalau videonya untuk jualan atau iklan, cek dulu izin komersial dari layanan suaranya.'],
  ['Buat animasi dan subtitle', 'Gambar harus menunjukkan apa yang sedang diucapkan, dan ganti sebelum penonton bosan. Subtitle per kata membantu orang yang menonton tanpa suara.'],
  ['Siapkan cover, caption, lalu upload', 'Tulisan di cover harus terbaca di layar HP. Tulis sumber faktanya di caption. Format 9:16 bisa dipakai untuk YouTube Shorts, Instagram Reels, dan TikTok.'],
];
const banding: [string, string, string, string][] = [
  ['Edit manual', 'Bebas mengatur semuanya', 'Harus bisa software edit, tiap tahap dikerjakan sendiri', 'Kamu yang suka mengedit'],
  ['Generator video AI', 'Cepat menghasilkan klip', 'Gaya dan tokoh bisa berubah antar klip', 'Klip suasana atau ilustrasi singkat'],
  ['Skill Claude Code', 'Riset, naskah, animasi, dan subtitle dalam satu alur, gayanya konsisten', 'Butuh komputer dan langganan Claude berbayar', 'Konten fakta yang tayang rutin'],
];
const tanya: [string, string][] = [
  ['Apakah harus bisa edit video?', 'Tidak, kalau animasi dan subtitle-nya dibuat AI. Kamu tetap perlu menonton hasilnya dan meminta revisi kalau ada yang kurang pas.'],
  ['Berapa panjang video fakta yang pas?', 'Sepanjang yang dibutuhkan untuk menjawab satu pertanyaan. Contoh video fakta di situs ini panjangnya 45 sampai 70 detik.'],
  ['Bisa bikin video fakta dari HP saja?', 'Untuk cara yang memakai Claude Code, tidak. Videonya dibuat di komputer Windows atau Mac. HP bisa dipakai untuk merekam suara dan mengupload.'],
  ['Apakah fakta dari AI bisa langsung dipercaya?', 'Jangan langsung. AI bisa salah, jadi buka sumber yang disebutkan dan cocokkan sebelum upload.'],
];
const ld = {
  '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESC, inLanguage: 'id', url: `${SITE_URL}${PATH}`, mainEntityOfPage: `${SITE_URL}${PATH}`,
  image: `${SITE_URL}/media/og-faktoon.jpg`, datePublished: '2026-12-23', dateModified: DIPERBARUI, author: { '@id': ORG_ID, '@type': 'Organization', name: 'Faktoon', url: `${SITE_URL}/tentang` }, publisher: { '@id': ORG_ID, '@type': 'Organization', name: 'Faktoon' },
};

export default function Panduan() {
  return (
    <main id="isi" className="art">
      <Ld data={ld} />
      <article className="wrap art-in">
        <Crumb items={[['Beranda', '/'], ['Cara bikin video fakta pakai AI', PATH]]} />
        <h1>Cara bikin video fakta unik pakai AI</h1>
        <p className="art-tgl">Ditulis oleh <Link href="/tentang">Faktoon</Link>, diperbarui <time dateTime={DIPERBARUI}>23 Desember 2026</time></p>
        <p className="art-jawab"><b>Jawaban singkat:</b> {JAWAB}</p>

        <h2>6 langkah bikin video fakta pakai AI</h2>
        <ol className="art-lk">{langkah.map(([t, d]) => <li key={t}><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>

        <h2>Cara mana yang cocok buat kamu?</h2>
        <div className="art-tb"><table>
          <thead><tr><th scope="col">Cara</th><th scope="col">Kelebihan</th><th scope="col">Kekurangan</th><th scope="col">Cocok untuk</th></tr></thead>
          <tbody>{banding.map(([a, ...r]) => <tr key={a}><th scope="row">{a}</th>{r.map((x) => <td key={x}>{x}</td>)}</tr>)}</tbody>
        </table></div>

        <h2>Contoh perintah untuk mulai</h2>
        <p>Kalau memakai skill Faktoon di Claude Code, cukup ketik topiknya:</p>
        <pre>bikin video kartun soal begadang</pre>
        <p>Claude lalu mencari sumber, menulis naskah, dan menunggu kamu setuju sebelum lanjut ke suara dan animasi. Hasilnya bisa dilihat di <Link href="/#contoh">contoh video jadi</Link>.</p>

        <h2>Kesalahan yang sering bikin video fakta dilewati</h2>
        <ul>
          <li>Dibuka dengan salam atau perkenalan, bukan langsung ke pertanyaannya.</li>
          <li>Satu video memuat banyak fakta, jadi tidak ada yang diingat.</li>
          <li>Tulisan di cover terlalu kecil untuk layar HP.</li>
          <li>Sumber faktanya tidak disebut, jadi penonton ragu.</li>
        </ul>

        <h2>Yang sering ditanyakan</h2>
        <div className="faq">{tanya.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>

        <div className="art-cta">
          <h2>Mau Claude yang mengerjakan tahapannya?</h2>
          <p>Faktoon berisi dua skill Claude Code untuk bikin video fakta, dari riset sampai caption. Harganya {rupiah(PRICE)}, sekali bayar. Langganan Claude dan biaya suara terpisah.</p>
          <Link className="btn lime lg" href="/#harga">Lihat isi paketnya <Arrow /></Link>
        </div>
      </article>
    </main>
  );
}
