import 'server-only';
import { SITE_URL, WA_TAMPIL, rupiah } from '../config';

// Email transaksi lewat Resend (domain mail.faktastudio.com). Butuh env RESEND_API_KEY di Vercel
// (nilainya sama dengan password SMTP Resend di Supabase). Tanpa key: dilewati, pesanan tetap jalan.
const DARI = process.env.EMAIL_FROM || 'Fakta Studio <pesanan@mail.faktastudio.com>';
export const EMAIL_ADMIN = process.env.NOTIF_EMAIL || 'admin@faktastudio.com';

export type StatusEmail = 'ok' | 'tanpa-key' | 'gagal';
export async function kirimEmail(ke: string, judul: string, html: string): Promise<StatusEmail> {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.warn('email dilewati: RESEND_API_KEY belum diisi'); return 'tanpa-key'; }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: DARI, to: [ke], subject: judul, html }), signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) console.error('email gagal', r.status, await r.text());
    return r.ok ? 'ok' : 'gagal';
  } catch (e) { console.error('email gagal', e); return 'gagal'; }
}

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const baris = (k: string, v: string) => `<tr><td style="padding:9px 0;color:#635a80;font-size:14px;">${esc(k)}</td><td style="padding:9px 0;text-align:right;font-size:14px;font-weight:700;color:#1a1236;">${v}</td></tr>`;
const tombol = (href: string, teks: string) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:22px;"><tr><td style="border-radius:999px;background:#4b32a8;border:2px solid #1a1236;"><a href="${href}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(teks)}</a></td></tr></table>`;

// Kerangka sama dengan template email Supabase (ungu-lime).
function bungkus(judul: string, isi: string) {
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(judul)}</title></head>
<body style="margin:0;padding:0;background:#f7f6fb;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f6fb;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:2px solid #1a1236;border-radius:20px;">
<tr><td style="padding:22px 28px;border-bottom:2px solid #1a1236;"><a href="${SITE_URL}" style="text-decoration:none;color:#4b32a8;"><img src="${SITE_URL}/media/logo-email.png" width="179" height="42" alt="Fakta Studio" style="display:block;border:0;height:42px;width:179px;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:800;color:#4b32a8;"></a></td></tr>
<tr><td style="padding:28px;font-family:Arial,Helvetica,sans-serif;color:#1a1236;"><h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#1a1236;">${esc(judul)}</h1>${isi}</td></tr>
<tr><td style="padding:16px 28px;background:#eff8d2;border-top:2px solid #1a1236;border-radius:0 0 18px 18px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#3a2f5e;">Email ini dikirim otomatis oleh Fakta Studio. Butuh bantuan? Hubungi WhatsApp ${esc(WA_TAMPIL)}.</td></tr>
</table></td></tr></table></body></html>`;
}

export type Pesanan = { id: number; nama: string; email: string; wa: string | null; produk: string; harga: number; status: string; batas_bayar?: string | null; dilaporkan_at?: string | null; ada_bukti?: boolean; addons?: { nama: string; harga: number }[] | null;
  metode: { jenis: string; nama: string; nomor: string | null; atas_nama: string | null } | null };
// Rincian produk + add-on (kosong kalau tanpa add-on, cukup baris Produk).
const rincian = (o: Pesanan) => o.addons?.length
  ? baris(o.produk, rupiah(o.harga - o.addons.reduce((n, x) => n + x.harga, 0))) + o.addons.map((x) => baris(`+ ${x.nama}`, rupiah(x.harga))).join('')
  : baris('Produk', esc(o.produk));
const jam = (d?: string | null) => d ? new Date(d).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + ' WIB' : '-';

export function emailPembeli(o: Pesanan, token: string) {
  const m = o.metode;
  const isi = `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#3a2f5e;">Halo ${esc(o.nama)}, pesanan kamu sudah tercatat. Selesaikan pembayaran sebelum <b style="color:#1a1236;">${esc(jam(o.batas_bayar))}</b> ya.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e2def0;border-bottom:1px solid #e2def0;">
${baris('Kode pesanan', `FS-${o.id}`)}${rincian(o)}${m ? baris('Bayar lewat', esc(m.nama)) : ''}${m?.nomor ? baris(m.jenis === 'bank' ? 'Nomor rekening' : 'Nomor', esc(m.nomor)) : ''}${m?.atas_nama ? baris('Atas nama', esc(m.atas_nama)) : ''}
<tr><td style="padding:12px 0;font-size:15px;color:#1a1236;font-weight:700;">Total</td><td style="padding:12px 0;text-align:right;font-size:22px;font-weight:800;color:#4b32a8;">${rupiah(o.harga)}</td></tr></table>
<p style="margin:16px 0 0;font-size:14px;line-height:1.6;color:#3a2f5e;">Transfer persis sesuai nominal. Setelah bayar, buka halaman pembayaran lalu klik <b>Saya sudah bayar</b>. Data masuk member dikirim ke email ini setelah dicek, jadi cek juga folder spam ya.</p>
${tombol(`${SITE_URL}/bayar/${token}`, 'Buka halaman pembayaran')}`;
  return bungkus(`Pesanan FS-${o.id}: tinggal bayar`, isi);
}

export function emailAdmin(o: Pesanan, jenis: 'baru' | 'lapor') {
  const isi = `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#3a2f5e;">${jenis === 'baru' ? 'Ada pesanan baru dari halaman checkout.' : `Pembeli melapor sudah bayar${o.ada_bukti ? ' dan mengunggah bukti' : ''}. Cek mutasi dulu sebelum aktifkan.`}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e2def0;border-bottom:1px solid #e2def0;">
${baris('Kode', `FS-${o.id}`)}${baris('Nama', esc(o.nama))}${baris('Email', esc(o.email))}${baris('WhatsApp', esc(o.wa))}${o.addons?.length ? rincian(o) : ''}${baris('Metode', esc(o.metode?.nama ?? '-'))}${baris('Nominal', rupiah(o.harga))}${baris('Status', jenis === 'baru' ? 'Menunggu pembayaran' : 'Lapor sudah bayar')}${baris('Batas bayar', esc(jam(o.batas_bayar)))}
</table>${tombol(`${SITE_URL}/admin?tab=pesanan&id=${o.id}`, 'Buka di admin')}`;
  return bungkus(jenis === 'baru' ? `Pesanan baru FS-${o.id} · ${rupiah(o.harga)}` : `FS-${o.id} lapor sudah bayar`, isi);
}

// Akses aktif: email login + password (sama seperti teks WA), sarankan ganti password setelah masuk.
export function emailAktif(o: { id: number; nama: string; email: string; produk: string }, password?: string) {
  const isi = `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#3a2f5e;">Halo ${esc(o.nama)}, pembayaran pesanan FS-${o.id} (${esc(o.produk)}) sudah kami terima. Akses member kamu sudah aktif.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e2def0;border-bottom:1px solid #e2def0;">
${baris('Halaman masuk', `<a href="${SITE_URL}/masuk" style="color:#4b32a8;">${esc(SITE_URL.replace(/^https?:\/\//, ''))}/masuk</a>`)}${baris('Email', esc(o.email))}${baris('Password', password ? `<span style="font-family:Consolas,monospace;font-size:16px;letter-spacing:.05em;">${esc(password)}</span>` : 'Pakai password akun kamu yang lama')}
</table>
<p style="margin:16px 0 0;font-size:14px;line-height:1.6;color:#3a2f5e;">${password ? 'Demi keamanan, ganti password setelah masuk (menu Ganti password). ' : ''}Di member area kamu bisa unduh paket, panduan, dan update berikutnya.</p>
${tombol(`${SITE_URL}/masuk`, 'Masuk member')}`;
  return bungkus('Akses Fakta Studio kamu sudah aktif', isi);
}
