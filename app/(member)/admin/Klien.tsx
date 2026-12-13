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
        <span className={`d-mail ${hasil.statusEmail === 'ok' ? 'ok' : 'no'}`}>{hasil.statusEmail === 'ok' ? `Email akses terkirim ke ${hasil.email}.` : hasil.statusEmail === 'tanpa-key' ? 'Email belum dikirim: RESEND_API_KEY belum diisi di Vercel. Kirim lewat WA dulu.' : 'Email gagal terkirim. Kirim lewat WA, lalu cek log Vercel.'}</span>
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
        <label>Versi<input className="m-in" name="versi" placeholder="V2.4" /></label>
      </div>
      <label>Judul (kalau satu file; kosongkan = pakai nama file)<input className="m-in" name="judul" placeholder="misal: Skill Fakta Studio" /></label>
      <label>Catatan (opsional)<input className="m-in" name="catatan" placeholder="Apa yang baru di versi ini" /></label>
      <button className="btn pri">Unggah</button>
      {info && <span className="m-muted">{info}</span>}
    </form>
  );
}


// Ganti isi file yang sudah ada (mis. update versi): unggah file baru, arahkan baris yang sama ke file itu, lalu hapus file lama.
// Judul, kategori, dan urutan tetap. Versi dan catatan boleh diisi ulang. Langsung dari browser (RLS storage: hanya admin).
export function GantiFile({ id, pathLama, versi }: { id: number; pathLama: string; versi: string }) {
  const [info, setInfo] = useState('');
  const [jalan, setJalan] = useState(false);
  async function kirim(f: FormData) {
    const file = f.get('file');
    if (!(file instanceof File) || file.size === 0) return setInfo('Pilih file dulu.');
    setJalan(true);
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    setInfo(`Mengunggah ${file.name}…`);
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const up = await s.storage.from('paket').upload(path, file);
    if (up.error) { setJalan(false); return setInfo(`Gagal unggah: ${up.error.message}`); }
    const baru: Record<string, unknown> = { path, ukuran: file.size, created_at: new Date().toISOString() };
    const v = String(f.get('versi') || '').trim();
    if (v) baru.versi = v;
    const cat = String(f.get('catatan') || '').trim();
    if (cat) baru.catatan = cat;
    const upd = await s.from('unduhan').update(baru).eq('id', id);
    if (upd.error) {
      await s.storage.from('paket').remove([path]); // batalkan: jangan tinggalkan file yatim
      setJalan(false);
      return setInfo(`Gagal memperbarui data: ${upd.error.message}`);
    }
    await s.storage.from('paket').remove([pathLama]); // file lama dibuang setelah yang baru aman tercatat
    location.reload();
  }
  return (
    <form action={kirim} className="m-form" style={{ marginTop: 10, paddingBottom: 10, borderBottom: '1px dashed var(--line, #ddd)' }}>
      <label>Ganti file dengan versi baru<input className="m-in" name="file" type="file" required /></label>
      <div className="m-grid">
        <label>Versi baru<input className="m-in" name="versi" defaultValue={versi} placeholder="V2.5" /></label>
        <label>Catatan versi ini<input className="m-in" name="catatan" placeholder="Apa yang baru (kosong = catatan lama)" /></label>
      </div>
      <button className="btn pri sm" disabled={jalan}>{jalan ? 'Mengunggah…' : 'Unggah & ganti file'}</button>
      {info && <span className="m-muted">{info}</span>}
    </form>
  );
}
