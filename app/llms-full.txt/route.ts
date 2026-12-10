import { faq } from '../content';
import { ringkas } from '../llms';

export const dynamic = 'force-static';

export function GET() {
  const body = `${ringkas()}
## Isi paket
- Skill Fakta Studio untuk Claude Code, sekali pasang dipakai terus.
- 2 template siap pakai: Terang dan Gelap.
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

## Lisensi
- Remotion gratis untuk perorangan dan perusahaan maksimal 3 orang. Tim lebih besar butuh lisensi perusahaan Remotion.
- Prinsip penyutradaraan diadaptasi dari video-director oleh win4r (lisensi MIT).
- Font di template: Montserrat dan JetBrains Mono (SIL OFL 1.1).

## Tanya jawab
${faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
