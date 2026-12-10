import type { Metadata } from 'next';
import Link from 'next/link';
import { meta, Ld, orgLd, KOTA, PROVINSI, INSTAGRAM, IG_HANDLE } from '../../site';
import Crumb from '../Crumb';

export const metadata: Metadata = meta({
  title: 'Tentang Kami',
  description: `Fakta Studio adalah brand dari ${KOTA}, ${PROVINSI}, yang membuat skill Claude Code berbahasa Indonesia untuk kreator, guru, UMKM, dan agensi konten.`,
  path: '/tentang',
});

export default function Tentang() {
  return (
    <main id="isi">
      <Ld data={{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Tentang Fakta Studio', about: orgLd }} />
      <section className="wrap s-hero">
        <Crumb items={[['Beranda', '/'], ['Tentang kami', '/tentang']]} />
        <h1>Tentang Fakta Studio</h1>
        <p className="lead">Brand dari {KOTA}, {PROVINSI}, yang membuat skill Claude Code untuk kreator konten Indonesia.</p>
      </section>
      <section className="wrap s-sec">
        <div className="s-prose">
          <h2>Kenapa kami bikin ini</h2>
          <p>Bikin satu video fakta itu banyak tahapnya: riset, menulis naskah, rekam suara, animasi, subtitle, cover, sampai caption untuk tiap platform. Kalau dikerjakan sendiri, idenya sering keburu basi sebelum videonya jadi.</p>
          <p>Fakta Studio merangkum tahapan itu jadi skill untuk Claude Code. Kamu cukup ketik topik dan rekam suara, Claude yang mengerjakan sisanya, dan kamu tinggal mengecek hasilnya.</p>
          <h2>Yang kami pegang</h2>
          <ul>
            <li><b>Fakta harus bersumber.</b> Tiap fakta dicek ke sumber asli, yang belum pasti ditandai, dan sumbernya ditulis di teks postingan.</li>
            <li><b>Jujur soal syarat.</b> Skill ini butuh Claude Code dengan langganan Claude berbayar, dan beberapa program gratis di komputermu. Kami tulis semuanya sebelum kamu beli.</li>
            <li><b>Tidak menjanjikan viral.</b> Skill mempercepat produksi dan menjaga gaya tetap konsisten. Views dan penjualan bergantung pada banyak hal di luar paket.</li>
            <li><b>Pakai bahasa Indonesia.</b> Dibuat untuk kreator edukasi, guru dan dosen, UMKM, serta agensi dan admin media sosial di Indonesia.</li>
          </ul>
          <h2>Skill kami</h2>
          <p>Skill pertama adalah <Link href="/skill/fakta-studio">Fakta Studio</Link>, untuk video fakta unik 9:16 dan video panjang YouTube. Skill lain akan menyusul dan tampil di <Link href="/skill">katalog skill</Link>.</p>
          <h2>Kenalan lebih dekat</h2>
          <p>Ikuti kami di Instagram <a href={INSTAGRAM} rel="noopener me" target="_blank">{IG_HANDLE}</a>, atau hubungi lewat halaman <Link href="/kontak">Kontak</Link>.</p>
          <p className="s-note">Fakta Studio bukan produk resmi Anthropic, Remotion, ElevenLabs, atau Tripo.</p>
        </div>
      </section>
    </main>
  );
}
