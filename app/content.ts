// Semua teks yang dipakai bersama oleh halaman, JSON-LD, dan llms.txt.
import { PRICE, PRICE_NORMAL, rupiah } from './config';

export const TITLE = 'Faktoon: Skill Claude Code untuk Bikin Video Fakta Unik';
export const DEF = 'Faktoon adalah paket dua skill Claude Code (Faktoon Kartun dan Faktoon Ilustrasi) untuk bikin video fakta unik. Kamu cukup ketik topik, lalu Claude mengerjakan riset bersumber, naskah, animasi, subtitle, cover, dan caption sampai video siap upload ke YouTube Shorts, Instagram Reels, TikTok, dan YouTube, tanpa perlu edit video sendiri.';
export const DESC = `Skill Claude Code untuk bikin video fakta unik: ketik topik, Claude riset bersumber, bikin naskah, animasi, subtitle, cover, dan caption. Sekali bayar ${rupiah(PRICE)}.`;

export const faq: { q: string; a: string }[] = [
  { q: 'Apa itu Faktoon?', a: 'Faktoon adalah paket berisi dua skill Claude Code untuk bikin video fakta: Faktoon Ilustrasi (video yang menjelaskan) dan Faktoon Kartun (video bercerita dan mode presenter). Kamu ketik topik, Claude mengerjakan riset, naskah, animasi, subtitle, cover, dan caption.' },
  { q: 'Apa bedanya Faktoon Kartun dan Faktoon Ilustrasi?', a: 'Faktoon Kartun membuat video bercerita dengan tokoh bergerak, plus mode presenter; jalan di Windows atau Mac chip Apple, suaranya lewat API Key Google (bayar sesuai pemakaian) atau rekaman ElevenLabs sendiri. Faktoon Ilustrasi membuat video yang menjelaskan satu benda atau kebiasaan, plus video panjang YouTube.' },
  { q: 'Apa itu skill Claude Code?', a: 'Skill Claude Code adalah paket instruksi dan file yang dipasang ke Claude Code supaya Claude bisa mengerjakan tugas khusus. Paket ini berisi dua: Faktoon Kartun dan Faktoon Ilustrasi.' },
  { q: 'Bagaimana cara bikin video fakta unik pakai AI?', a: 'Pasang skill-nya di Claude Code, ketik topiknya, lalu siapkan suara: ElevenLabs atau suaramu sendiri (Faktoon Kartun bisa juga suara Google AI). Claude yang mengerjakan riset, naskah, animasi, subtitle, cover, dan caption sampai video siap upload.' },
  { q: 'Berapa harganya?', a: `Harga perkenalan ${rupiah(PRICE)} sekali bayar (harga normal ${rupiah(PRICE_NORMAL)}). Langganan Claude, biaya suara (ElevenLabs atau API Key Google), dan alat lain dibayar terpisah ke penyedianya.` },
  { q: 'Ada update? Bayar lagi?', a: 'Update gratis untuk pembeli. Perbaikan dan template baru yang nanti ditambahkan bisa kamu ambil tanpa bayar lagi. Saat ini isinya dua skill (Faktoon Ilustrasi dengan tema Terang dan Gelap, serta Faktoon Kartun) dan 4 contoh episode siap pakai yang bisa kamu tiru topiknya (Contoh scroll, Bawang, Otak Kosong, dan Air Fryer). Isinya akan bertambah.' },
  { q: 'Bisa dipakai di Claude chat biasa atau claude.ai di browser?', a: 'Tidak. Kedua skill hanya jalan di Claude Code (menu Code di aplikasi Claude Desktop), karena videonya dibuat di komputermu sendiri. Butuh langganan Claude berbayar.' },
  { q: 'Harus bisa coding?', a: 'Tidak. Kamu cukup ngobrol pakai prompt biasa. Ada PDF berisi prompt siap salin untuk mulai dan untuk revisi. Claude yang menjalankan perintah teknis.' },
  { q: 'Apa yang wajib disiapkan?', a: 'Claude Code dengan langganan Claude berbayar, akun ElevenLabs (atau rekam suara sendiri), dan beberapa program gratis: Node.js 20+, Google Chrome, ffmpeg, serta Python dengan faster-whisper (untuk Faktoon Ilustrasi; Faktoon Kartun memasang alatnya sendiri, sekitar 1 GB). Claude bantu cek dan pandu pemasangannya. Tripo opsional untuk cover 3D.' },
  { q: 'Bisa bikin video panjang YouTube?', a: 'Bisa, lewat Faktoon Ilustrasi. Ada template video panjang YouTube versi terang dan gelap, dibagi per bagian, dengan subtitle, thumbnail, file subtitle untuk YouTube, serta judul, deskripsi, dan sumber. Contoh di halaman ini panjangnya 4 menit 42 detik.' },
  { q: 'Hasil pertama langsung sempurna?', a: 'Belum tentu, dan itu wajar. Sebelum jadi video final, Claude kasih lihat hasilnya dulu untuk kamu cek. Revisi cukup lewat chat, dan yang diubah hanya bagian yang kamu minta.' },
  { q: 'Tanpa Tripo bisa?', a: 'Bisa. Video dan cover tetap jadi pakai cover bawaan (versi terang dan gelap). Tripo cuma untuk yang mau cover gaya 3D, dan model Tripo tidak ikut paket.' },
  { q: 'Pakai suara sendiri, bukan AI?', a: 'Bisa. Rekam suaramu, tarik file mp3-nya ke chat, alurnya sama.' },
  { q: 'Faktanya bisa dipercaya?', a: 'Setiap fakta dicek ke sumber aslinya, yang belum pasti ditandai, dan sumbernya ditulis di teks postingan. Tetap cek ulang sebelum upload, karena kamu yang bertanggung jawab atas isi channel-mu.' },
  { q: 'Dijamin viral atau laku?', a: 'Tidak. Paket ini mempercepat produksi dan menjaga gaya tetap konsisten. Views dan penjualan bergantung pada topik, channel, dan banyak hal di luar paket.' },
  { q: 'Boleh dipakai untuk klien atau agensi?', a: 'Boleh, dengan catatan lisensi alatnya. Remotion gratis untuk perorangan dan perusahaan dengan maksimal 3 orang; tim yang lebih besar butuh lisensi perusahaan dari Remotion. Paket gratis ElevenLabs tidak boleh untuk konten komersial.' },
];

