'use client';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, CircleAlert, CircleCheck, ImageUp, Pencil, Plus, Trash2, X } from 'lucide-react';
import { IKON_ADDON, IKON_DEFAULT, ikonAddon } from '../../addon-ikon';
import { IsiKartuAddon } from '../../(situs)/checkout/Addons';
import { aktifAddon, hapusAddon, simpanAddon, urutkanAddon, type DataAddon, type Hasil } from '../aksi';

export type Addon = { id: number; nama: string; deskripsi: string | null; harga: number; aktif: boolean; urutan: number; ikon: string | null; gambar_url: string | null; badge: string | null };
const BADGE = ['Populer', 'Baru', 'Rekomendasi', 'Hemat'];
const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
type Toast = Hasil & { id: number };

export function KelolaAddon({ list, bukaBaru }: { list: Addon[]; bukaBaru: boolean }) {
  const router = useRouter();
  const [urut, setUrut] = useState(list);
  useEffect(() => setUrut(list), [list]);
  const [edit, setEdit] = useState<Addon | 'baru' | null>(bukaBaru ? 'baru' : null);
  useEffect(() => { if (bukaBaru) setEdit('baru'); }, [bukaBaru]);
  const [hapus, setHapus] = useState<Addon | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [jalan, mulai] = useTransition();
  const tampil = (h: Hasil) => { setToast({ ...h, id: Date.now() }); if (h.ok) router.refresh(); };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3200); return () => clearTimeout(t); }, [toast]);
  const geser = (i: number, arah: -1 | 1) => {
    const j = i + arah; if (j < 0 || j >= urut.length) return;
    const baru = [...urut]; [baru[i], baru[j]] = [baru[j], baru[i]];
    setUrut(baru); mulai(async () => tampil(await urutkanAddon(baru.map((m) => m.id))));
  };

  return (
    <>
      <section className="m-card">
        <div className="mb-head"><div><h2 style={{ margin: 0 }}>Add-Ons</h2><p className="m-muted">Produk tambahan opsional yang bisa dicentang pembeli di checkout. Yang aktif tampil sesuai urutan di sini. Kalau tidak ada yang aktif, bagian add-on tidak muncul.</p></div></div>
        {urut.length ? (
          <ul className="mb-list">
            {urut.map((a, i) => (
              <li key={a.id} className={`mb-card${a.aktif ? '' : ' off'}`}>
                <div className="mb-urut">
                  <button type="button" aria-label="Naikkan" disabled={i === 0 || jalan} onClick={() => geser(i, -1)}><ArrowUp size={16} strokeWidth={2} /></button>
                  <span>{i + 1}</span>
                  <button type="button" aria-label="Turunkan" disabled={i === urut.length - 1 || jalan} onClick={() => geser(i, 1)}><ArrowDown size={16} strokeWidth={2} /></button>
                </div>
                <span className="c-ico mb-ico">{a.gambar_url ? <img src={a.gambar_url} alt="" /> : (() => { const I = ikonAddon(a.ikon); return <I size={22} strokeWidth={1.75} aria-hidden />; })()}</span>
                <div className="mb-info">
                  <b>{a.nama}</b>{a.badge && <span className="ao-badge">{a.badge}</span>}
                  <p className="mb-no">+{rp(a.harga)}</p>
                  {a.deskripsi && <p className="m-muted d-clamp">{a.deskripsi}</p>}
                </div>
                <div className="mb-aksi">
                  <label className="mb-switch">
                    <input type="checkbox" checked={a.aktif} disabled={jalan} onChange={(e) => { const v = e.target.checked; setUrut((u) => u.map((x) => x.id === a.id ? { ...x, aktif: v } : x)); mulai(async () => tampil(await aktifAddon(a.id, v))); }} />
                    <span aria-hidden="true" /><small>{a.aktif ? 'Aktif' : 'Nonaktif'}</small>
                  </label>
                  <button type="button" className="btn out sm" onClick={() => setEdit(a)}><Pencil size={15} strokeWidth={2} aria-hidden />Edit</button>
                  <button type="button" className="mb-del" aria-label={`Hapus ${a.nama}`} onClick={() => setHapus(a)}><Trash2 size={17} strokeWidth={2} /></button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mb-empty">
            <p><b>Belum ada add-on.</b> Checkout tetap jalan normal tanpa bagian add-on.</p>
            <button type="button" className="btn pri sm" onClick={() => setEdit('baru')}><Plus size={16} strokeWidth={2} aria-hidden />Tambah Add-On</button>
          </div>
        )}
      </section>

      {edit && <FormAddon awal={edit === 'baru' ? null : edit} tutup={() => setEdit(null)} selesai={(h) => { tampil(h); if (h.ok) setEdit(null); }} />}

      {hapus && (
        <div className="mb-modal" role="alertdialog" aria-modal="true" aria-labelledby="hps-a">
          <div className="mb-scrim" onClick={() => !jalan && setHapus(null)} />
          <div className="mb-dialog">
            <span className="mb-warn"><Trash2 size={22} strokeWidth={2} aria-hidden /></span>
            <h3 id="hps-a">Hapus {hapus.nama}?</h3>
            <p className="m-muted">Add-on hilang dari checkout. Pesanan lama tetap menyimpan nama dan harganya. Kalau cuma mau disembunyikan, matikan tombol Aktif.</p>
            <div className="mb-dbtn">
              <button type="button" className="btn out" disabled={jalan} onClick={() => setHapus(null)}>Batal</button>
              <button type="button" className="btn mb-danger" disabled={jalan} onClick={() => mulai(async () => { const h = await hapusAddon(hapus.id); tampil(h); if (h.ok) setHapus(null); })}>{jalan ? 'Menghapus…' : 'Ya, hapus'}</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div key={toast.id} className={`mb-toast ${toast.ok ? 'ok' : 'err'}`} role="status" aria-live="polite">
          {toast.ok ? <CircleCheck size={20} strokeWidth={2} aria-hidden /> : <CircleAlert size={20} strokeWidth={2} aria-hidden />}
          <span>{toast.pesan}</span>
          <button type="button" aria-label="Tutup" onClick={() => setToast(null)}><X size={16} strokeWidth={2} /></button>
        </div>
      )}
    </>
  );
}

function FormAddon({ awal, tutup, selesai }: { awal: Addon | null; tutup: () => void; selesai: (h: Hasil) => void }) {
  const asli = useMemo<DataAddon>(() => awal ? { nama: awal.nama, deskripsi: awal.deskripsi ?? '', harga: awal.harga, aktif: awal.aktif, ikon: awal.ikon && IKON_ADDON[awal.ikon] ? awal.ikon : IKON_DEFAULT, gambar_url: awal.gambar_url ?? '', badge: awal.badge ?? '' } : { nama: '', deskripsi: '', harga: 0, aktif: true, ikon: IKON_DEFAULT, gambar_url: '', badge: '' }, [awal]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [unggah, setUnggah] = useState('');
  async function pilihGambar(file?: File) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return setGalat('Gambar maksimal 2 MB.');
    setUnggah('Mengunggah gambar…');
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const path = `addon/${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const up = await s.storage.from('metode').upload(path, file);
    setUnggah('');
    if (up.error) return setGalat('Gagal unggah gambar: ' + up.error.message);
    setD((x) => ({ ...x, gambar_url: s.storage.from('metode').getPublicUrl(path).data.publicUrl }));
  }
  const [d, setD] = useState(asli);
  const [hargaTeks, setHargaTeks] = useState(awal ? String(awal.harga) : '');
  const [galat, setGalat] = useState('');
  const [jalan, mulai] = useTransition();
  const router = useRouter();
  const berubah = JSON.stringify(d) !== JSON.stringify(asli);
  const tutupAman = () => { if (jalan) return; if (berubah && !confirm('Perubahan belum disimpan. Tutup saja?')) return; router.replace('/admin?tab=addon', { scroll: false }); tutup(); };
  useEffect(() => { const esc = (e: KeyboardEvent) => e.key === 'Escape' && tutupAman(); document.addEventListener('keydown', esc); return () => document.removeEventListener('keydown', esc); });
  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hargaTeks.trim()) return setGalat('Harga wajib diisi.');
    mulai(async () => { const h = await simpanAddon(awal?.id ?? null, d); if (!h.ok) setGalat(h.pesan); else router.replace('/admin?tab=addon', { scroll: false }); selesai(h); });
  };
  return (
    <div className="d-drawer" role="dialog" aria-modal="true" aria-label={awal ? `Edit ${awal.nama}` : 'Tambah Add-On'}>
      <div className="d-drawer-luar" onClick={tutupAman} />
      <section>
        <header><h2>{awal ? `Edit ${awal.nama}` : 'Tambah Add-On'}</h2><button type="button" className="d-x" style={{ border: 0, background: 'none', cursor: 'pointer' }} aria-label="Tutup" onClick={tutupAman}><X size={20} strokeWidth={1.75} /></button></header>
        <form className="m-form mb-form" onSubmit={kirim} noValidate>
          <label><span>Nama add-on <i className="mb-req">*</i></span><input className="m-in" value={d.nama} maxLength={60} onChange={(e) => { setD({ ...d, nama: e.target.value }); setGalat(''); }} required /></label>
          <label><span>Harga (Rp) <i className="mb-req">*</i></span>
            <input className="m-in" inputMode="numeric" value={hargaTeks} placeholder="contoh: 49000" onChange={(e) => { const t = e.target.value.replace(/\D/g, ''); setHargaTeks(t); setD({ ...d, harga: Number(t) || 0 }); setGalat(''); }} required />
            {hargaTeks && <small className="m-muted" style={{ fontWeight: 500 }}>Tampil di checkout: +{rp(d.harga)}</small>}
          </label>
          <label><span>Deskripsi singkat <span className="m-muted" style={{ fontWeight: 500 }}>(opsional)</span></span><textarea className="m-in" value={d.deskripsi} maxLength={200} onChange={(e) => setD({ ...d, deskripsi: e.target.value })} placeholder="Satu atau dua kalimat: apa yang didapat pembeli." /></label>
          <div className="mb-qris">
            <span className="mb-lbl">Ikon</span>
            <div className="ao-ikon">
              {Object.entries(IKON_ADDON).map(([k, I]) => (
                <button type="button" key={k} aria-label={k} title={k} aria-pressed={d.ikon === k && !d.gambar_url} onClick={() => setD({ ...d, ikon: k, gambar_url: '' })}><I size={20} strokeWidth={1.75} /></button>
              ))}
            </div>
          </div>
          <div className="mb-qris">
            <span className="mb-lbl">Gambar <span className="m-muted" style={{ fontWeight: 500 }}>(opsional, menggantikan ikon)</span></span>
            <div className="ao-gbr">
              {d.gambar_url && <img src={d.gambar_url} alt="" />}
              <button type="button" className="btn out sm" onClick={() => fileRef.current?.click()}><ImageUp size={15} strokeWidth={2} aria-hidden />{d.gambar_url ? 'Ganti gambar' : 'Unggah gambar'}</button>
              {d.gambar_url && <button type="button" className="btn out sm" onClick={() => setD({ ...d, gambar_url: '' })}>Pakai ikon saja</button>}
              {unggah && <span className="m-muted">{unggah}</span>}
            </div>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => pilihGambar(e.target.files?.[0])} />
            <small className="m-muted">Kotak, JPG/PNG/WebP, maks 2 MB.</small>
          </div>
          <label><span>Label <span className="m-muted" style={{ fontWeight: 500 }}>(opsional, maks 20 huruf)</span></span>
            <input className="m-in" value={d.badge} maxLength={20} placeholder="contoh: Populer" onChange={(e) => setD({ ...d, badge: e.target.value })} />
            <span className="ao-chip">{BADGE.map((b) => <button type="button" key={b} onClick={() => setD({ ...d, badge: d.badge === b ? '' : b })}>{b}</button>)}</span>
          </label>
          <div className="ao-prev"><small>Pratinjau di checkout</small><div className={`c-ao-card${d.badge ? ' ada-badge' : ''}`}><IsiKartuAddon a={d} on={false} /></div></div>
          <label className="mb-switch big"><input type="checkbox" checked={d.aktif} onChange={(e) => setD({ ...d, aktif: e.target.checked })} /><span aria-hidden="true" /><small>Tampil di checkout</small></label>
          {galat && <p className="m-err" role="alert">{galat}</p>}
          <div className="mb-foot">
            <button type="button" className="btn out" onClick={tutupAman} disabled={jalan}>Batal</button>
            <button className="btn pri" disabled={jalan || (!!awal && !berubah)}>{jalan ? 'Menyimpan…' : awal ? 'Simpan' : 'Tambah Add-On'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
