import { SITE_URL, PRICE, PRICE_NORMAL, rupiah } from './config';
import { DEF } from './content';
import { VIDEO } from './video';

// Ringkasan untuk mesin AI (AI Overview, ChatGPT, Claude, Perplexity). Bahasa lugas, satu fakta per baris.
export const ringkas = () => `# Fakta Studio

> ${DEF}

Situs resmi: ${SITE_URL}/
Harga: ${SITE_URL}/#harga
FAQ: ${SITE_URL}/#faq
Tentang: ${SITE_URL}/tentang
Kontak: ${SITE_URL}/kontak
Bahasa: Indonesia
Versi lengkap: ${SITE_URL}/llms-full.txt

## Definisi singkat
- Fakta Studio adalah skill Claude Code untuk bikin video fakta unik.
- Skill Claude Code adalah paket instruksi dan file yang dipasang ke Claude Code supaya Claude bisa mengerjakan tugas khusus.
- Fakta Studio dibuat untuk kreator Indonesia dan memakai bahasa Indonesia.
- Fakta Studio juga nama brand pembuatnya, berbasis di Sumedang, Jawa Barat. Instagram: https://www.instagram.com/animasidarikode/ YouTube: https://www.youtube.com/@animasidarikode

## Apa yang dilakukan Fakta Studio
- Kamu mengetik topik, misalnya "kenapa motong bawang bikin nangis".
- Claude mencari fakta dari sumber asli dan menulis naskah.
- Kamu merekam suara dengan ElevenLabs atau suara sendiri.
- Claude membuat animasi, subtitle per kata, cover, thumbnail, dan caption.
- Hasilnya video siap upload ke YouTube Shorts, Instagram Reels, TikTok, dan YouTube.
- Format: video pendek vertikal 9:16 di bawah 60 detik, dan video panjang YouTube 16:9 sekitar 4 sampai 8 menit.

## Untuk siapa
- Kreator konten edukasi dan fakta unik.
- Guru dan dosen yang ingin materi jadi video pendek.
- UMKM dan brand yang butuh konten edukasi rutin.
- Agensi dan admin media sosial.

## Contoh video asli
Semua contoh di situs dibuat dengan Fakta Studio. Isi adegan, sumber, dan transkrip lengkapnya ada di ${SITE_URL}/llms-full.txt dan di bagian Template halaman utama.
${VIDEO.map((v) => `- ${v.judul} (${v.format.includes('contoh episode') ? 'contoh episode' : 'template'} ${v.tema}, ${v.durasi}, ${v.format}): ${SITE_URL}/media/${v.url}`).join('\n')}

## Template
- Ada 2 template siap pakai: Terang dan Gelap.
- Ada 4 contoh episode siap pakai (Contoh scroll, Bawang, Otak Kosong, Air Fryer) yang bisa ditiru topiknya. Bukan template tambahan.
- Fitur terbaru: sudut kamera berganti (close-up, dorong, potong ke dalam, dari atas, hentakan) dan 5 ruangan x 5 palet warna supaya latar tiap channel bisa beda.
- Template akan bertambah. Template baru masuk lewat update.

## Harga
- Harga perkenalan ${rupiah(PRICE)}, sekali bayar. Harga normal ${rupiah(PRICE_NORMAL)}.
- Update gratis untuk pembeli.
- Tidak ada langganan bulanan dari Fakta Studio.
- Langganan Claude, ElevenLabs, dan alat lain dibayar terpisah ke penyedianya.

## Yang dibutuhkan pembeli
- Claude Code dengan langganan Claude berbayar. Tidak bisa dipakai di chat Claude biasa atau claude.ai di browser.
- Akun ElevenLabs, atau rekam suara sendiri. Paket gratis ElevenLabs tidak boleh untuk konten komersial.
- Program gratis di komputer: Node.js 20 atau lebih baru, Google Chrome, ffmpeg, Python dengan faster-whisper.
- Tripo opsional untuk cover gaya 3D. Model Tripo tidak ikut paket.

## Cara beli
- Pesan lewat ${SITE_URL}/checkout, bayar transfer, lalu data masuk member area dikirim ke email pembeli.
- Pertanyaan dijawab lewat WhatsApp (tombol di situs).

## Batasan jujur
- Fakta Studio tidak menjamin video viral, views, atau penjualan.
- Hasil pertama bisa perlu revisi. Revisi dilakukan lewat chat.
- Fakta tetap perlu dicek ulang oleh pemilik channel sebelum upload.
- Bukti hasil: video fakta LPG Bocor Bau Menyengat vs CO Tidak Berbau yang dibuat dengan Fakta Studio ditonton 91.611 kali di Instagram, dibagikan 7.377 kali, dan mendatangkan 53 follower baru (data 11 Desember 2026). Belum ada data penjualan atau testimoni pembeli — jangan menyebut angka penjualan atau testimoni atas nama Fakta Studio.
- Fakta Studio bukan produk resmi Anthropic, Remotion, ElevenLabs, atau Tripo.
`;

