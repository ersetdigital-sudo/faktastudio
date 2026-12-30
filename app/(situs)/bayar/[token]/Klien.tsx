'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { laporBayar } from '../../../(member)/aksi-bayar';
import { catatBeli, catatLangkah } from '../../Pixel';
import { Check, Copy } from 'lucide-react';

export function Salin({ teks, label = 'Salin' }: { teks: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="btn out sm c-salin" onClick={() => navigator.clipboard.writeText(teks).then(() => { setOk(true); setTimeout(() => setOk(false), 1500); })}>
      {ok ? <Check size={15} strokeWidth={2.2} aria-hidden /> : <Copy size={15} strokeWidth={2} aria-hidden />}{ok ? 'Tersalin' : label}
    </button>
  );
}

// Bukti diunggah langsung dari browser ke bucket privat 'bukti' (folder = token pesanan, dicek RLS storage).
export function Lapor({ token, ulang = false, kode, nilai }: { token: string; ulang?: boolean; kode: string; nilai: number }) {
  const [info, setInfo] = useState('');
  const [jalan, setJalan] = useState(false);
  const router = useRouter();
  useEffect(() => { if (!ulang) catatLangkah('LihatCaraBayar'); }, [ulang]);
  async function kirim(f: FormData) {
    const file = f.get('bukti');
    setJalan(true);
    let path: string | null = null;
    if (file instanceof File && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) { setJalan(false); return setInfo('File maksimal 5 MB.'); }
      setInfo('Mengunggah bukti…');
      const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
      path = `${token}/${Date.now()}-${file.name.replace(/[^\w.-]/g, '_').slice(-60)}`;
      const up = await s.storage.from('bukti').upload(path, file, { contentType: file.type || undefined });
      if (up.error) { setJalan(false); return setInfo('Gagal unggah bukti. Pastikan file gambar atau PDF, maksimal 5 MB.'); }
    } else if (ulang) { setJalan(false); return setInfo('Pilih file bukti dulu.'); }
    const r = await laporBayar(token, path);
    setJalan(false);
    if (!r.ok) return setInfo('Gagal menyimpan. Coba lagi atau chat WhatsApp.');
    if (!ulang) catatBeli(kode, nilai);
    setInfo('');
    router.refresh();
  }
  return (
    <form action={kirim} className="m-form">
      <label>{ulang ? 'Susulkan bukti transfer' : 'Bukti transfer (opsional)'}<input className="m-in" name="bukti" type="file" accept="image/*,application/pdf" /></label>
      <button className={`btn ${ulang ? 'out sm' : 'pri'}`} disabled={jalan}>{jalan ? 'Memproses…' : ulang ? 'Kirim bukti' : 'Saya sudah bayar'}</button>
      {info && <span className="m-muted">{info}</span>}
    </form>
  );
}

// Hitung mundur batas bayar. Warna berubah saat sisa < 3 jam (kuning) dan < 1 jam (merah). Habis: halaman dimuat ulang.
export function Timer({ batas, totalJam }: { batas: string; totalJam: number }) {
  const akhir = new Date(batas).getTime();
  const [sisa, setSisa] = useState<number | null>(null);
  const router = useRouter();
  useEffect(() => {
    const tik = () => { const s = Math.max(0, akhir - Date.now()); setSisa(s); if (s === 0) { clearInterval(id); setTimeout(() => router.refresh(), 800); } };
    const id = setInterval(tik, 1000); tik();
    return () => clearInterval(id);
  }, [akhir, router]);
  const ms = sisa ?? totalJam * 3600e3; // sebelum terpasang di browser: tampil '--' (hindari beda isi server/browser)
  const j = Math.floor(ms / 3600e3), m = Math.floor((ms % 3600e3) / 60e3), d = Math.floor((ms % 60e3) / 1000);
  const nada = sisa === null ? '' : ms < 3600e3 ? 'kritis' : ms < 3 * 3600e3 ? 'awas' : '';
  const pct = Math.max(0, Math.min(100, (ms / (totalJam * 3600e3)) * 100));
  const jamTampil = new Date(akhir).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const kotak = (n: number, l: string) => <span className="t-box"><b>{sisa === null ? '--' : String(n).padStart(2, '0')}</b><small>{l}</small></span>;
  return (
    <div className={`t-wrap ${nada}`} role="timer" aria-live="off">
      <div className="t-top"><span>Selesaikan pembayaran dalam</span></div>
      <div className="t-row">{kotak(j, 'Jam')}<i>:</i>{kotak(m, 'Menit')}<i>:</i>{kotak(d, 'Detik')}</div>
      <div className="t-bar"><span style={{ width: `${pct}%` }} /></div>
      <p className="t-sub">Batas: {jamTampil} WIB</p>
    </div>
  );
}
