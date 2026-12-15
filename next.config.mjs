/** @type {import('next').NextConfig} */
// Jalan di Vercel (bukan static export lagi) karena member area butuh server.
// Landing "/" tetap dibangun statis saat build, jadi tetap secepat sebelumnya.
const cache = (source, value) => ({ source, headers: [{ key: 'Cache-Control', value }] });

export default {
  images: { unoptimized: true }, // gambar sudah dioptimasi manual, tidak pakai Image Optimization Vercel
  trailingSlash: false,
  // www dialihkan permanen ke domain tanpa www (satu alamat resmi, cegah duplikat di Google).
  // Landing Fakta Studio ada di beranda; alamat lama /skill/fakta-studio dialihkan permanen.
  // Harga dan FAQ ada di landing, jadi alamat /harga dan /faq diarahkan ke bagiannya.
  async redirects() { return [{ source: '/:path*', has: [{ type: 'host', value: 'www.faktastudio.com' }], destination: 'https://faktastudio.com/:path*', permanent: true }, { source: '/skill/fakta-studio', destination: '/', permanent: true }, { source: '/skill', destination: '/', permanent: true }, { source: '/katalog', destination: '/', permanent: true }, { source: '/harga', destination: '/#harga', permanent: true }, { source: '/faq', destination: '/#faq', permanent: true }]; },
  // Browser menyimpan aset, jadi pengunjung yang kembali tidak mengunduh ulang (hemat transfer Vercel).
  async headers() {
    return [
      // Media: simpan 7 hari. Kalau mengganti isi file, pakai nama file baru supaya langsung terlihat.
      cache('/media/:file*', 'public, max-age=604800, stale-while-revalidate=86400'),
      cache('/media/f/:file*', 'public, max-age=31536000, immutable'), // font tidak pernah berubah (aturan terakhir menang)
      cache('/:file(favicon.ico|icon.svg|icon-192.png|icon-512.png|apple-touch-icon.png|site.webmanifest)', 'public, max-age=86400'),
    ];
  },
};
