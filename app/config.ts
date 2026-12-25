// ============================================================
// GANTI DI SINI SEBELUM TAYANG. Semua link & harga diambil dari file ini.
// ============================================================
export const SITE_URL = 'https://faktastudio.com'; // domain final (tanpa garis miring di akhir)
// Link Lynk.id. Kosongkan ('') selama belum dipakai: tombol beli lalu membuka halaman checkout sendiri (/checkout).
export const LYNK_URL: string = '';
export const WA_NUMBER: string = '6285603324143'; // nomor WhatsApp format 62..., tanpa + dan spasi
export const PIXEL_ID: string = '1635138569873370'; // Meta Pixel "Faktoon" (Events Manager). Kosongkan ('') untuk mematikan.
export const PRICE = 79000; // harga perkenalan
export const PRICE_NORMAL = 299000; // harga normal (dicoret). WAJIB harga yang memang akan berlaku.

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');

// Pesan siap kirim di WhatsApp
export const WA_TEXT_BELI = `Halo kak, saya mau beli Faktoon (dua skill Claude Code untuk video fakta 9:16) di harga perkenalan ${rupiah(PRICE)}. Cara bayarnya gimana ya?`;
export const WA_TEXT = 'Halo kak, saya tertarik sama Faktoon dan mau tanya dulu sebelum beli. Apa saja yang perlu saya siapkan supaya bisa langsung bikin video?';

// ------------------------------------------------------------
// Di bawah ini tidak perlu diubah.
// ------------------------------------------------------------
const wa = (t: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
export const WA_URL = wa(WA_TEXT);
export const BUY_URL = LYNK_URL || '/checkout';
export const WA_BELI_URL = wa(WA_TEXT_BELI); // cadangan kalau metode bayar belum diisi
export const PRODUK = 'Paket Faktoon'; // nama produk di checkout & pesanan

// Strip "Pratinjau" muncul sendiri selama ada isian contoh (link Lynk.id contoh atau nomor WA contoh).
// Lynk.id kosong itu sah: tombol beli memakai halaman checkout.
export const MASIH_SEMENTARA = LYNK_URL.includes('USERNAME') || WA_NUMBER === '6281234567890' || !/^62\d{8,13}$/.test(WA_NUMBER);
export const SHOW_PREVIEW_NOTE = MASIH_SEMENTARA;

// Pengaman: build untuk tayang (TAYANG=1 npm run build) ditolak kalau masih ada isian contoh.
if (process.env.TAYANG && MASIH_SEMENTARA) {
  throw new Error('config.ts masih berisi link Lynk.id contoh atau nomor WA contoh/tidak valid. Ganti dulu sebelum tayang.');
}

// Nomor WA versi enak dibaca untuk footer, misal 6285603324143 -> +62 856-0332-4143
export const WA_TAMPIL = '+62 ' + WA_NUMBER.slice(2).replace(/^(\d{3})(\d{4})(\d+)$/, '$1-$2-$3');

// Batas waktu bayar pesanan checkout (jam, 1-72). Lewat batas: pesanan kedaluwarsa, admin tetap bisa aktifkan manual.
export const BATAS_BAYAR_JAM = 24;
