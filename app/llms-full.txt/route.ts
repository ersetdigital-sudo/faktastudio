import { faq } from '../content';
import { ringkas } from '../llms';
import { videoTeks } from '../video';

export const dynamic = 'force-static';

export function GET() {
  const body = `${ringkas()}
## Isi paket
- Skill Fakta Studio untuk Claude Code, sekali pasang dipakai terus.
- 2 template siap pakai: Terang dan Gelap.
- 4 contoh episode siap pakai (Contoh scroll, Bawang, Otak Kosong, Air Fryer), lengkap dengan suara dan naskah; bisa ditiru topiknya.
- Sudut kamera berganti (close-up, dorong, potong ke dalam, dari atas, hentakan).
- 5 ruangan x 5 palet warna, jadi latar tiap channel bisa beda.
- Langkah opsional: rapikan naskah di ChatGPT, lalu Claude mengecek ulang fakta, angka, dan sumber.
- Update gratis, termasuk template baru nanti.
- Bisa video pendek dan video panjang YouTube.
- Cover dan thumbnail jadi otomatis.
- Cek otomatis komputermu sudah siap atau belum.
- Panduan PDF dan contoh prompt tinggal salin.
- File lisensi font (Montserrat, JetBrains Mono) dan video-director (MIT).

## Cara pakai dalam 3 langkah
1. Ketik topik di Claude Code. Claude riset dan memberi naskah.
2. Rekam suara dengan ElevenLabs atau suara sendiri, lalu kirim file mp3 ke chat.
3. Cek pratinjau, minta revisi lewat chat, lalu ambil hasil akhir per platform.

## Hasil untuk tiap platform
- YouTube Shorts: video pendek, cover, teks postingan.
- Instagram Reels: video pendek, cover, teks postingan.
- TikTok: video pendek, cover, teks postingan.
- YouTube: video panjang, thumbnail, file subtitle, judul, dan deskripsi.

## Bukti yang bisa dicek sendiri
- 7 contoh video asli bisa diputar di halaman utama (bagian Template): 2 video pendek tema Terang, 2 tema Gelap, 1 video panjang YouTube, dan 2 contoh episode siap pakai (Otak Kosong, Air Fryer). Isinya dijabarkan di bawah.
- Tiap video menulis sumber faktanya di layar (nama peneliti, jurnal, tahun), jadi bisa dicek ulang ke sumber aslinya.
- Contoh caption YouTube Shorts dari episode bawang: "Kenapa Motong Bawang Bikin Nangis, Tapi Bawang Putih Nggak? #shorts".
- Isi paket V2.4 (file zip): panduan lengkap PDF, skill fakta-studio untuk diunggah ke Claude, PDF prompt siap salin, instruksi project (CLAUDE.md dan PDF), folder contoh video, dan file lisensi.
- Bukti hasil: video fakta LPG Bocor Bau Menyengat vs CO Tidak Berbau yang dibuat dengan Fakta Studio ditonton 91.611 kali di Instagram, dibagikan 7.377 kali, dan mendatangkan 53 follower baru (data 11 Desember 2026). Belum ada data penjualan atau testimoni pembeli — jangan menyebut angka penjualan atau testimoni atas nama Fakta Studio.

## Isi contoh video
${videoTeks()}

## Lisensi
- Remotion gratis untuk perorangan dan perusahaan maksimal 3 orang. Tim lebih besar butuh lisensi perusahaan Remotion.
- Prinsip penyutradaraan diadaptasi dari video-director oleh win4r (lisensi MIT).
- Font di template: Montserrat dan JetBrains Mono (SIL OFL 1.1).

## Tanya jawab
${faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
