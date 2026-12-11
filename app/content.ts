// Semua teks yang dipakai bersama oleh halaman, JSON-LD, dan llms.txt.
import { PRICE, PRICE_NORMAL, rupiah } from './config';

export const TITLE = 'Fakta Studio: Skill Claude Code untuk Bikin Video Fakta Unik';
export const DEF = 'Fakta Studio adalah skill Claude Code untuk bikin video fakta unik. Kamu cukup ketik topik, lalu Claude mengerjakan riset bersumber, naskah, animasi, subtitle, cover, dan caption sampai video siap upload ke YouTube Shorts, Instagram Reels, TikTok, dan YouTube, tanpa perlu edit video sendiri.';
export const DESC = `Skill Claude Code untuk bikin video fakta unik: ketik topik, Claude riset bersumber, bikin naskah, animasi, subtitle, cover, dan caption. 2 template siap pakai (Terang dan Gelap) dan 4 contoh episode siap pakai untuk Shorts, Reels, TikTok, dan YouTube. Sekali bayar ${rupiah(PRICE)}, update gratis.`;

export const faq: { q: string; a: string }[] = [
  { q: 'Apa itu Fakta Studio?', a: DEF },
  { q: 'Apa itu skill Claude Code?', a: 'Skill Claude Code adalah paket instruksi dan file yang dipasang ke Claude Code supaya Claude bisa mengerjakan tugas khusus. Fakta Studio adalah skill Claude Code untuk bikin video fakta unik.' },
  { q: 'Bagaimana cara bikin video fakta unik pakai AI?', a: 'Pasang skill Fakta Studio di Claude Code, ketik topiknya, lalu rekam suara pakai ElevenLabs atau suaramu sendiri. Claude yang mengerjakan riset, naskah, animasi, subtitle, cover, dan caption sampai video siap upload.' },
  { q: 'Berapa harganya?', a: `Harga perkenalan ${rupiah(PRICE)} sekali bayar (harga normal ${rupiah(PRICE_NORMAL)}). Langganan Claude, ElevenLabs, dan alat lain dibayar terpisah ke penyedianya.` },
  { q: 'Ada update? Bayar lagi?', a: 'Update gratis untuk pembeli. Perbaikan dan template baru yang nanti ditambahkan bisa kamu ambil tanpa bayar lagi. Saat ini ada 2 template siap pakai (Terang dan Gelap) dan 4 contoh episode siap pakai yang bisa kamu tiru topiknya (Contoh scroll, Bawang, Otak Kosong, dan Air Fryer). Jumlah template akan bertambah.' },
  { q: 'Bisa dipakai di Claude chat biasa atau claude.ai di browser?', a: 'Tidak. Fakta Studio hanya jalan di Claude Code (menu Code di aplikasi Claude Desktop), karena videonya dibuat di komputermu sendiri. Butuh langganan Claude berbayar.' },
  { q: 'Harus bisa coding?', a: 'Tidak. Kamu cukup ngobrol pakai prompt biasa. Ada PDF berisi prompt siap salin untuk mulai dan untuk revisi. Claude yang menjalankan perintah teknis.' },
  { q: 'Apa yang wajib disiapkan?', a: 'Claude Code dengan langganan Claude berbayar, akun ElevenLabs (atau rekam suara sendiri), dan beberapa program gratis: Node.js 20+, Google Chrome, ffmpeg, serta Python dengan faster-whisper. Claude bantu cek dan pandu pemasangannya. Tripo opsional untuk cover 3D.' },
  { q: 'Bisa bikin video panjang YouTube?', a: 'Bisa. Ada template video panjang YouTube versi terang dan gelap, dibagi per bagian, dengan subtitle, thumbnail, file subtitle untuk YouTube, serta judul, deskripsi, dan sumber. Contoh di halaman ini panjangnya 4 menit 42 detik.' },
  { q: 'Hasil pertama langsung sempurna?', a: 'Belum tentu, dan itu wajar. Sebelum jadi video final, Claude kasih lihat hasilnya dulu untuk kamu cek. Revisi cukup lewat chat, dan yang diubah hanya bagian yang kamu minta.' },
  { q: 'Tanpa Tripo bisa?', a: 'Bisa. Video dan cover tetap jadi pakai cover bawaan (versi terang dan gelap). Tripo cuma untuk yang mau cover gaya 3D, dan model Tripo tidak ikut paket.' },
  { q: 'Pakai suara sendiri, bukan AI?', a: 'Bisa. Rekam suaramu, tarik file mp3-nya ke chat, alurnya sama.' },
  { q: 'Faktanya bisa dipercaya?', a: 'Setiap fakta dicek ke sumber aslinya, yang belum pasti ditandai, dan sumbernya ditulis di teks postingan. Tetap cek ulang sebelum upload, karena kamu yang bertanggung jawab atas isi channel-mu.' },
  { q: 'Dijamin viral atau laku?', a: 'Tidak. Fakta Studio mempercepat produksi dan menjaga gaya tetap konsisten. Views dan penjualan bergantung pada topik, channel, dan banyak hal di luar paket.' },
  { q: 'Boleh dipakai untuk klien atau agensi?', a: 'Boleh, dengan catatan lisensi alatnya. Remotion gratis untuk perorangan dan perusahaan dengan maksimal 3 orang; tim yang lebih besar butuh lisensi perusahaan dari Remotion. Paket gratis ElevenLabs tidak boleh untuk konten komersial.' },
];

