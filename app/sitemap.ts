import type { MetadataRoute } from 'next';
import { SITE_URL } from './config';
import { HALAMAN, SKILLS, DIPERBARUI } from './site';
export const dynamic = 'force-static';
// Semua halaman publik. Member area (/masuk, /akun, /admin, /unduh) dan /api sengaja tidak dimasukkan.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE_URL}${p === '/' ? '/' : p}`;
  return [
    ...HALAMAN.map((h) => ({ url: url(h.path), lastModified: DIPERBARUI, priority: h.prioritas })),
    ...SKILLS.filter((s) => s.status === 'tersedia' && s.href !== '/').map((s) => ({ url: url(s.href), lastModified: DIPERBARUI, priority: 0.9 })),
  ];
}
