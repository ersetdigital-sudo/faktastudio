'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { laporBayar } from '../../../(member)/aksi-bayar';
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
export function Lapor({ token, ulang = false }: { token: string; ulang?: boolean }) {
  const [info, setInfo] = useState('');
  const [jalan, setJalan] = useState(false);
  const router = useRouter();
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
