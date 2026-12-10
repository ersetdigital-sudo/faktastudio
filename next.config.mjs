/** @type {import('next').NextConfig} */
// Static export: hasilnya HTML statis di folder out/, bisa di-host di Vercel, Netlify, Cloudflare Pages.
// PREVIEW=1 membuat path aset relatif supaya bisa dibuka di pratinjau artifact.
export default {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  assetPrefix: process.env.PREVIEW ? '.' : undefined,
};
