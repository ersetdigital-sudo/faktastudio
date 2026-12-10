'use client';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, CircleAlert, CircleCheck, PackagePlus, Pencil, Plus, Trash2, X } from 'lucide-react';
import { aktifAddon, hapusAddon, simpanAddon, urutkanAddon, type DataAddon, type Hasil } from '../aksi';

export type Addon = { id: number; nama: string; deskripsi: string | null; harga: number; aktif: boolean; urutan: number };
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
        <div className="mb-head"><div><h2 style={{ margin: 0 }}>Add-ons</h2><p className="m-muted">Produk tambahan opsional yang bisa dicentang pembeli di checkout. Yang aktif tampil sesuai urutan di sini. Kalau tidak ada yang aktif, bagian add-on tidak muncul.</p></div></div>
        {urut.length ? (
          <ul className="mb-list">
            {urut.map((a, i) => (
              <li key={a.id} className={`mb-card${a.aktif ? '' : ' off'}`}>
                <div className="mb-urut">
                  <button type="button" aria-label="Naikkan" disabled={i === 0 || jalan} onClick={() => geser(i, -1)}><ArrowUp size={16} strokeWidth={2} /></button>
                  <span>{i + 1}</span>
                  <button type="button" aria-label="Turunkan" disabled={i === urut.length - 1 || jalan} onClick={() => geser(i, 1)}><ArrowDown size={16} strokeWidth={2} /></button>
                </div>
                <span className="c-ico mb-ico"><PackagePlus size={22} strokeWidth={1.75} aria-hidden /></span>
                <div className="mb-info">
                  <b>{a.nama}</b>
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
            <button type="button" className="btn pri sm" onClick={() => setEdit('baru')}><Plus size={16} strokeWidth={2} aria-hidden />Tambah add-on</button>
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
  const asli = useMemo<DataAddon>(() => awal ? { nama: awal.nama, deskripsi: awal.deskripsi ?? '', harga: awal.harga, aktif: awal.aktif } : { nama: '', deskripsi: '', harga: 0, aktif: true }, [awal]);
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
    <div className="d-drawer" role="dialog" aria-modal="true" aria-label={awal ? `Edit ${awal.nama}` : 'Tambah add-on'}>
      <div className="d-drawer-luar" onClick={tutupAman} />
      <section>
        <header><h2>{awal ? `Edit ${awal.nama}` : 'Tambah add-on'}</h2><button type="button" className="d-x" style={{ border: 0, background: 'none', cursor: 'pointer' }} aria-label="Tutup" onClick={tutupAman}><X size={20} strokeWidth={1.75} /></button></header>
        <form className="m-form mb-form" onSubmit={kirim} noValidate>
          <label><span>Nama add-on <i className="mb-req">*</i></span><input className="m-in" value={d.nama} maxLength={60} onChange={(e) => { setD({ ...d, nama: e.target.value }); setGalat(''); }} required /></label>
          <label><span>Harga (Rp) <i className="mb-req">*</i></span>
            <input className="m-in" inputMode="numeric" value={hargaTeks} placeholder="contoh: 49000" onChange={(e) => { const t = e.target.value.replace(/\D/g, ''); setHargaTeks(t); setD({ ...d, harga: Number(t) || 0 }); setGalat(''); }} required />
            {hargaTeks && <small className="m-muted" style={{ fontWeight: 500 }}>Tampil di checkout: +{rp(d.harga)}</small>}
          </label>
          <label><span>Deskripsi singkat <span className="m-muted" style={{ fontWeight: 500 }}>(opsional)</span></span><textarea className="m-in" value={d.deskripsi} maxLength={200} onChange={(e) => setD({ ...d, deskripsi: e.target.value })} placeholder="Satu atau dua kalimat: apa yang didapat pembeli." /></label>
          <label className="mb-switch big"><input type="checkbox" checked={d.aktif} onChange={(e) => setD({ ...d, aktif: e.target.checked })} /><span aria-hidden="true" /><small>Tampil di checkout</small></label>
          {galat && <p className="m-err" role="alert">{galat}</p>}
          <div className="mb-foot">
            <button type="button" className="btn out" onClick={tutupAman} disabled={jalan}>Batal</button>
            <button className="btn pri" disabled={jalan || (!!awal && !berubah)}>{jalan ? 'Menyimpan…' : awal ? 'Simpan' : 'Tambah add-on'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
