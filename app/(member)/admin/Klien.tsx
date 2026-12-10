'use client';
import { useActionState, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { aktifkan, type HasilAktif } from '../aksi';
import { SITE_URL } from '../../config';
import { KATEGORI } from '../kategori';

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
// Bisa pilih/seret banyak file sekaligus; tiap file jadi satu baris unduhan di kategori yang dipilih.
export function Upload() {
  const [info, setInfo] = useState('');
  async function kirim(f: FormData) {
    const files = f.getAll('file').filter((x): x is File => x instanceof File && x.size > 0);
    if (!files.length) return setInfo('Pilih file dulu.');
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const kategori = String(f.get('kategori_baru') || f.get('kategori') || 'Lainnya').trim();
    const judulForm = String(f.get('judul')).trim();
    for (const [i, file] of files.entries()) {
      setInfo(`Mengunggah ${i + 1}/${files.length}: ${file.name}`);
      const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
      const up = await s.storage.from('paket').upload(path, file);
      if (up.error) return setInfo(`Gagal unggah ${file.name}: ${up.error.message}`);
      const judul = files.length === 1 && judulForm ? judulForm : file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      const ins = await s.from('unduhan').insert({ judul, kategori, versi: String(f.get('versi')) || null, catatan: String(f.get('catatan')) || null, path, ukuran: file.size });
      if (ins.error) return setInfo(`${file.name} terunggah tapi gagal dicatat: ${ins.error.message}`);
    }
    location.reload();
  }
  return (
    <form action={kirim} className="m-form">
      <label>File (boleh banyak, bisa diseret ke sini)<input className="m-in d-drop" name="file" type="file" multiple required /></label>
      <div className="m-grid">
        <label>Kategori<select className="m-in" name="kategori" defaultValue="Skill">{KATEGORI.map((k) => <option key={k}>{k}</option>)}</select></label>
        <label>Atau kategori baru<input className="m-in" name="kategori_baru" placeholder="opsional" /></label>
        <label>Versi<input className="m-in" name="versi" placeholder="V2.1" /></label>
      </div>
      <label>Judul (kalau satu file; kosongkan = pakai nama file)<input className="m-in" name="judul" placeholder="misal: Skill Fakta Studio" /></label>
      <label>Catatan (opsional)<input className="m-in" name="catatan" placeholder="Apa yang baru di versi ini" /></label>
      <button className="btn pri">Unggah</button>
      {info && <span className="m-muted">{info}</span>}
    </form>
  );
}

// Gambar QRIS: diunggah dari browser ke bucket publik 'metode' (RLS: hanya admin), URL publiknya disimpan di form.
export function GambarMetode({ awal }: { awal?: string | null }) {
  const [url, setUrl] = useState(awal ?? '');
  const [info, setInfo] = useState('');
  async function pilih(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setInfo('Mengunggah…');
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const up = await s.storage.from('metode').upload(path, file);
    if (up.error) return setInfo('Gagal unggah: ' + up.error.message);
    setUrl(s.storage.from('metode').getPublicUrl(path).data.publicUrl);
    setInfo('Terunggah. Klik Simpan supaya tersimpan.');
  }
  return (
    <div className="m-form" style={{ gap: 6 }}>
      <span style={{ fontWeight: 600, fontSize: 14 }}>Gambar QRIS (opsional, JPG/PNG maks 2 MB)</span>
      <input type="hidden" name="gambar_url" value={url} />
      {url && <img src={url} alt="Pratinjau gambar" style={{ width: 140, borderRadius: 10, border: '1px solid var(--ln)' }} />}
      <div className="m-row">
        <input className="m-in" type="file" accept="image/png,image/jpeg,image/webp" onChange={pilih} style={{ flex: 1 }} />
        {url && <button type="button" className="btn out sm" onClick={() => { setUrl(''); setInfo('Gambar dilepas. Klik Simpan.'); }}>Hapus gambar</button>}
      </div>
      {info && <span className="m-muted">{info}</span>}
    </div>
  );
}
