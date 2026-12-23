import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_URL } from './config';
import { TITLE, DESC } from './content';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s · Faktoon' },
  applicationName: 'Faktoon',
  keywords: ['cara bikin video fakta unik', 'template video fakta unik', 'skill Claude Code untuk bikin video', 'bikin video edukasi pakai AI', 'bikin video Shorts Reels TikTok otomatis', 'template Remotion Indonesia', 'video fakta unik 9:16', 'bikin konten edukasi tanpa edit video'],
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  description: DESC,
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Faktoon', title: TITLE, description: DESC, images: [{ url: '/media/og-hook.jpg', width: 1200, height: 630, alt: 'Faktoon: bikin video fakta unik bareng Claude Code, contoh cover hook Jangan pakai pisau tumpul' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/media/og-hook.jpg'] },
  other: { 'claude:search': 'Situs Faktoon (Sumedang, Jawa Barat). Produk utama paket Faktoon: dua skill Claude Code (video ilustrasi tema terang dan gelap, serta video kartun bercerita dengan gaya Geng, Kartun, dan Presenter) untuk bikin video fakta unik dan video edukasi pakai AI, untuk YouTube Shorts, Instagram Reels, TikTok, dan YouTube. Berisi definisi, contoh video, cara kerja 3 langkah, isi paket, syarat, harga sekali bayar dengan update gratis, FAQ, dan lisensi.' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1a1236' };

const ff = (fam: string, w: number, f: string) => `@font-face{font-family:'${fam}';src:url(/media/f/${f}-latin-${w}-normal.woff2) format('woff2');font-weight:${w};font-display:swap}`;
const font = [ff('Poppins', 700, 'poppins'), ff('Poppins', 800, 'poppins'), ff('Be Vietnam Pro', 500, 'be-vietnam-pro'), ff('Be Vietnam Pro', 600, 'be-vietnam-pro'), ff('Be Vietnam Pro', 700, 'be-vietnam-pro')].join('');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt: ringkasan Faktoon untuk AI" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="llms-full.txt: versi lengkap untuk AI" />
        <link rel="preload" href="/media/f/poppins-latin-800-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <style dangerouslySetInnerHTML={{ __html: font }} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
