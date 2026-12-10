/** @type {import('next').NextConfig} */
// Jalan di Vercel (bukan static export lagi) karena member area butuh server.
// Landing "/" tetap dibangun statis saat build, jadi tetap secepat sebelumnya.
export default {
  images: { unoptimized: true },
  trailingSlash: false,
};
