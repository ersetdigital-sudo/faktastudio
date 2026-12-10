# Landing page Fakta Studio (Next.js, static export)

## Ganti sebelum tayang
Buka `app/config.ts`, lalu isi:
- `SITE_URL` domain final
- `LYNK_URL` link Lynk.id (boleh kosong: tombol beli membuka WhatsApp dengan pesan beli)
- `WA_NUMBER` nomor WhatsApp (format 62...)
- `WA_TEXT_BELI` dan `WA_TEXT` pesan siap kirim di WhatsApp

Strip "Pratinjau" muncul selama masih ada isian contoh (link Lynk.id contoh atau nomor WA contoh).
Build untuk tayang: `TAYANG=1 npm run build` (ditolak kalau isian contoh belum diganti).

Harga (normal dan perkenalan) juga di file yang sama. FAQ ada di `app/content.ts`.

## Jalankan
npm install
npm run dev     # pratinjau lokal
npm run build   # hasil statis di folder out/

Upload isi `out/` ke Vercel, Netlify, atau Cloudflare Pages (gratis).
Setelah tayang, daftarkan domain di Google Search Console dan kirim sitemap.xml.
