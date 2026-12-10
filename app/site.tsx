// Kerangka situs: menu, daftar skill, data brand, dan pembuat metadata per halaman.
// Skill baru cukup ditambah di SKILLS; halaman katalog, sitemap, dan member area ikut membaca dari sini.
import type { Metadata } from 'next';
import { SITE_URL, WA_NUMBER, WA_URL, PRICE } from './config';

export const BRAND = 'Fakta Studio';
export const KOTA = 'Sumedang';
export const PROVINSI = 'Jawa Barat';
export const INSTAGRAM = 'https://www.instagram.com/animasidarikode/';
export const IG_HANDLE = '@animasidarikode';
export const WA_TAMPIL_LOKAL = '0' + WA_NUMBER.slice(2).replace(/^(\d{3})(\d{4})(\d+)$/, '$1-$2-$3'); // 0856-0332-4143
export const LOGO = `${SITE_URL}/icon-512.png`;

export const NAV: [string, string][] = [
  ['/', 'Beranda'], ['/skill', 'Skill'], ['/harga', 'Harga'], ['/faq', 'FAQ'], ['/tentang', 'Tentang kami'], ['/kontak', 'Kontak'],
];

export type Skill = { slug: string; href: string; nama: string; ringkas: string; untuk: string; harga: number; status: 'tersedia' | 'segera'; poster: string; video?: string };
export const SKILLS: Skill[] = [
  {
    slug: 'fakta-studio', href: '/', nama: 'Fakta Studio', status: 'tersedia', harga: PRICE,
    ringkas: 'Ketik topik, Claude riset bersumber, bikin naskah, animasi, subtitle, cover, dan caption sampai video fakta unik siap upload.',
    untuk: 'Video fakta 9:16 untuk Shorts, Reels, TikTok, plus video panjang YouTube',
    poster: '/media/bawang-poster.webp', video: '/media/bawang-hemat.mp4',
  },
];
export const skillBySlug = (slug: string) => SKILLS.find((s) => s.slug === slug);

// Halaman di sitemap. Landing Fakta Studio ada di beranda (/); skill berikutnya bisa punya halaman /skill/<slug>.
export const HALAMAN: { path: string; prioritas: number }[] = [
  { path: '/', prioritas: 1 }, { path: '/skill', prioritas: 0.8 }, { path: '/harga', prioritas: 0.7 },
  { path: '/faq', prioritas: 0.6 }, { path: '/tentang', prioritas: 0.5 }, { path: '/kontak', prioritas: 0.5 },
];
export const DIPERBARUI = '2026-12-10';

// Metadata lengkap per halaman. openGraph di halaman MENGGANTI milik layout (tidak digabung),
// jadi semua isian OG ditulis ulang di sini supaya tiap halaman punya OG utuh.
export function meta({ title, description, path, image = '/media/og.jpg', absolut = false }: { title: string; description: string; path: string; image?: string; absolut?: boolean }): Metadata {
  return {
    title: absolut ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'id_ID', siteName: BRAND, title, description, url: path, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export const ORG_ID = `${SITE_URL}/#organisasi`;
export const orgLd = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: `${SITE_URL}/`, logo: LOGO,
  description: 'Fakta Studio membuat skill Claude Code untuk kreator konten Indonesia, dimulai dari skill untuk bikin video fakta unik yang bersumber.',
  address: { '@type': 'PostalAddress', addressLocality: KOTA, addressRegion: PROVINSI, addressCountry: 'ID' },
  sameAs: [INSTAGRAM],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: `+${WA_NUMBER}`, url: WA_URL, availableLanguage: ['id'] }],
};
export const webLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#situs`, name: BRAND, url: `${SITE_URL}/`, inLanguage: 'id', publisher: { '@id': ORG_ID } };
export const crumbLd = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
});
export const Ld = ({ data }: { data: object | object[] }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
