# Landing page + member area Fakta Studio (Next.js di Vercel)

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
npm run build   # cek build (landing "/" tetap statis)

Deploy di Vercel (impor repo GitHub). Landing dibangun statis, halaman member jalan di server.

## Member area (/masuk, /akun, /admin)
1. Buat project Supabase, jalankan `supabase/schema.sql` di SQL editor.
2. Salin `.env.example` jadi `.env.local` dan isi. Isi 2 variabel yang sama di Vercel > Settings > Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   Tidak ada kunci rahasia: akun pembeli dibuat lewat fungsi SQL `admin_buat_akun` yang hanya bisa dipanggil admin.
3. Akun admin: buat user di Supabase > Authentication (centang Auto Confirm), lalu jalankan
   `update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'EMAIL_ADMIN');`
4. Supabase > Authentication > URL Configuration: isi Site URL dengan domain final.

Alur: pembeli klik Beli, isi data di /checkout dan pilih metode bayar, lalu dapat halaman bayar pribadi (/bayar/<token>) berisi rekening/QRIS dan tombol "Saya sudah bayar" (+ unggah bukti, opsional).
Pesanan masuk ke /admin dengan status menunggu. Admin cek transfer, klik "Lunas & aktifkan".
Metode bayar (bank, e-wallet, QRIS) diatur di /admin > Metode bayar. Selama belum ada metode aktif, /checkout mengarahkan ke WhatsApp.
Pesanan manual via WA tetap bisa lewat tombol "Tambah pesanan".
Akun pembeli dibuat otomatis dengan password acak, teks WA siap kirim muncul di layar.
Lynk.id nanti: tambah webhook yang insert ke `orders` dengan `sumber='lynk'` dan `ref_eksternal` = id transaksi (unik, jadi tidak dobel), lalu panggil logika yang sama dengan tombol aktifkan.
Setelah tayang, daftarkan domain di Google Search Console dan kirim sitemap.xml.
