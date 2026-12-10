'use client';
import { useActionState, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { aktifkan, type HasilAktif } from '../aksi';
import { SITE_URL } from '../../config';

// Tetap terpasang setelah lunas supaya teks WA tidak hilang saat daftar pesanan di-refresh.
export function Aktifkan({ id, perlu }: { id: number; perlu: boolean }) {
  const [hasil, act, jalan] = useActionState<HasilAktif, FormData>(aktifkan, null);
  if (hasil?.email) {
    const pesan = `Halo kak, pembayaran Fakta Studio sudah kami terima 🙏\n\nMasuk member di ${SITE_URL}/masuk\nEmail: ${hasil.email}\n` +
      (hasil.password ? `Password: ${hasil.password}\n\nPassword bisa diganti setelah masuk.` : `Password: pakai password akun kakak yang lama.`) +
      `\n\nDi sana kakak bisa unduh paket dan panduannya. Selamat berkarya!`;
    const wa = hasil.wa?.replace(/\D/g, '').replace(/^0/, '62');
    return (
      <div className="m-ok m-form">
        <span>{hasil.pesan} Kirim pesan ini ke pembeli:</span>
        <textarea className="m-in" readOnly value={pesan} onFocus={(e) => e.target.select()} />
        <div className="m-row">
          <button type="button" className="btn out sm" onClick={() => navigator.clipboard.writeText(pesan)}>Salin</button>
          {wa && <a className="btn lime sm" href={`https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noopener">Kirim via WA</a>}
        </div>
      </div>
    );
  }
  if (!perlu) return null;
  return (
    <form action={act} className="m-row">
      <input type="hidden" name="id" value={id} />
      <button className="btn pri sm" disabled={jalan}>{jalan ? 'Memproses…' : 'Lunas & aktifkan'}</button>
      {hasil && <span className="m-err">{hasil.pesan}</span>}
    </form>
  );
}

// Upload langsung dari browser ke Supabase (file zip bisa lebih besar dari batas body server Vercel). RLS storage: hanya admin.
export function Upload() {
  const [info, setInfo] = useState('');
  async function kirim(f: FormData) {
    const file = f.get('file') as File;
    if (!file?.size) return setInfo('Pilih file dulu.');
    setInfo('Mengunggah…');
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const up = await s.storage.from('paket').upload(path, file);
    if (up.error) return setInfo('Gagal unggah: ' + up.error.message);
    const ins = await s.from('unduhan').insert({ judul: String(f.get('judul')), versi: String(f.get('versi')) || null, catatan: String(f.get('catatan')) || null, path });
    if (ins.error) return setInfo('File terunggah tapi gagal dicatat: ' + ins.error.message);
    location.reload();
  }
  return (
    <form action={kirim} className="m-form">
      <div className="m-grid">
        <label>Judul<input className="m-in" name="judul" defaultValue="Paket Fakta Studio" required /></label>
        <label>Versi<input className="m-in" name="versi" placeholder="V2.1" /></label>
      </div>
      <label>Catatan (opsional)<input className="m-in" name="catatan" placeholder="Apa yang baru di versi ini" /></label>
      <label>File<input className="m-in" name="file" type="file" required /></label>
      <button className="btn pri">Unggah</button>
      {info && <span className="m-muted">{info}</span>}
    </form>
  );
}
