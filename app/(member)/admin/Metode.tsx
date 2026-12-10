'use client';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { ArrowDown, ArrowUp, CircleAlert, CircleCheck, ImageUp, Pencil, Plus, Trash2, X } from 'lucide-react';
import { aktifMetode, hapusMetode, simpanMetode, urutkanMetode, type DataMetode, type Hasil } from '../aksi';
import { IKON_JENIS, JENIS, LABEL_JENIS, type Metode } from '../metode';

type Baris = Metode & { aktif: boolean; urutan: number };

// Isian per jenis: QRIS hanya nama + gambar, bank/e-wallet nomor + atas nama.
const SARAN: Record<string, string[]> = {
  bank: ['BCA', 'BRI', 'BNI', 'Mandiri', 'BSI', 'CIMB Niaga', 'Permata', 'BTN', 'Bank Jago', 'SeaBank'],
  ewallet: ['DANA', 'OVO', 'GoPay', 'ShopeePay', 'LinkAja'],
  qris: ['QRIS'], lainnya: [],
};
const LABEL_NAMA: Record<string, string> = { bank: 'Nama bank', ewallet: 'Nama e-wallet', qris: 'Nama tampilan', lainnya: 'Nama metode' };
const kosong = (jenis = 'bank'): DataMetode => ({ jenis, nama: jenis === 'qris' ? 'QRIS' : '', nomor: '', atas_nama: '', petunjuk: '', gambar_url: '', aktif: true });
const dariBaris = (m: Baris): DataMetode => ({ jenis: m.jenis, nama: m.nama, nomor: m.nomor ?? '', atas_nama: m.atas_nama ?? '', petunjuk: m.petunjuk ?? '', gambar_url: m.gambar_url ?? '', aktif: m.aktif });

type Toast = Hasil & { id: number };

export function KelolaMetode({ list, bukaBaru }: { list: Baris[]; bukaBaru: boolean }) {
  const router = useRouter();
  const [urut, setUrut] = useState(list);
  useEffect(() => setUrut(list), [list]);
  const [edit, setEdit] = useState<Baris | 'baru' | null>(bukaBaru ? 'baru' : null);
  useEffect(() => { if (bukaBaru) setEdit('baru'); }, [bukaBaru]);
  const [hapus, setHapus] = useState<Baris | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [jalan, mulai] = useTransition();

  const tampil = (h: Hasil) => { setToast({ ...h, id: Date.now() }); if (h.ok) router.refresh(); };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3200); return () => clearTimeout(t); }, [toast]);

  const geser = (i: number, arah: -1 | 1) => {
    const j = i + arah; if (j < 0 || j >= urut.length) return;
    const baru = [...urut]; [baru[i], baru[j]] = [baru[j], baru[i]];
    setUrut(baru);
    mulai(async () => tampil(await urutkanMetode(baru.map((m) => m.id))));
  };

  return (
    <>
      <section className="m-card">
        <div className="mb-head">
          <div><h2 style={{ margin: 0 }}>Metode pembayaran</h2><p className="m-muted">Yang aktif tampil di checkout sesuai urutan di sini. Pesanan lama tetap menyimpan data metode saat dipesan.</p></div>
        </div>
        {urut.length ? (
          <ul className="mb-list">
            {urut.map((m, i) => {
              const Ico = IKON_JENIS[m.jenis] ?? IKON_JENIS.lainnya;
              return (
                <li key={m.id} className={`mb-card${m.aktif ? '' : ' off'}`}>
                  <div className="mb-urut">
                    <button type="button" aria-label="Naikkan" disabled={i === 0 || jalan} onClick={() => geser(i, -1)}><ArrowUp size={16} strokeWidth={2} /></button>
                    <span>{i + 1}</span>
                    <button type="button" aria-label="Turunkan" disabled={i === urut.length - 1 || jalan} onClick={() => geser(i, 1)}><ArrowDown size={16} strokeWidth={2} /></button>
                  </div>
                  {m.jenis === 'qris' && m.gambar_url
                    ? <img className="mb-thumb" src={m.gambar_url} alt="" />
                    : <span className="c-ico mb-ico"><Ico size={22} strokeWidth={1.75} aria-hidden /></span>}
                  <div className="mb-info">
                    <div className="m-row" style={{ gap: 6 }}><b>{m.nama}</b><span className="m-tag abu">{LABEL_JENIS[m.jenis]}</span></div>
                    {m.nomor && <p className="mb-no">{m.nomor}</p>}
                    <p className="m-muted">{m.atas_nama ? `a.n. ${m.atas_nama}` : m.jenis === 'qris' ? 'Scan QRIS' : '-'}</p>
                  </div>
                  <div className="mb-aksi">
                    <label className="mb-switch" title={m.aktif ? 'Tampil di checkout' : 'Disembunyikan'}>
                      <input type="checkbox" checked={m.aktif} disabled={jalan} onChange={(e) => { const v = e.target.checked; setUrut((u) => u.map((x) => x.id === m.id ? { ...x, aktif: v } : x)); mulai(async () => tampil(await aktifMetode(m.id, v))); }} />
                      <span aria-hidden="true" /><small>{m.aktif ? 'Aktif' : 'Nonaktif'}</small>
                    </label>
                    <button type="button" className="btn out sm" onClick={() => setEdit(m)}><Pencil size={15} strokeWidth={2} aria-hidden />Edit</button>
                    <button type="button" className="mb-del" aria-label={`Hapus ${m.nama}`} onClick={() => setHapus(m)}><Trash2 size={17} strokeWidth={2} /></button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mb-empty">
            <p><b>Belum ada metode bayar.</b> Selama kosong, tombol di halaman checkout mengarah ke WhatsApp.</p>
            <button type="button" className="btn pri sm" onClick={() => setEdit('baru')}><Plus size={16} strokeWidth={2} aria-hidden />Tambah metode</button>
          </div>
        )}
      </section>

      {edit && <FormMetode awal={edit === 'baru' ? null : edit} tutup={() => setEdit(null)} selesai={(h) => { tampil(h); if (h.ok) setEdit(null); }} />}

      {hapus && (
        <div className="mb-modal" role="alertdialog" aria-modal="true" aria-labelledby="hps-j">
          <div className="mb-scrim" onClick={() => !jalan && setHapus(null)} />
          <div className="mb-dialog">
            <span className="mb-warn"><Trash2 size={22} strokeWidth={2} aria-hidden /></span>
            <h3 id="hps-j">Hapus {hapus.nama}?</h3>
            <p className="m-muted">Metode ini hilang dari checkout. Pesanan lama tidak terpengaruh. Kalau cuma mau disembunyikan sementara, matikan saja tombol Aktif.</p>
            <div className="mb-dbtn">
              <button type="button" className="btn out" disabled={jalan} onClick={() => setHapus(null)}>Batal</button>
              <button type="button" className="btn mb-danger" disabled={jalan} onClick={() => mulai(async () => { const h = await hapusMetode(hapus.id); tampil(h); if (h.ok) setHapus(null); })}>{jalan ? 'Menghapus…' : 'Ya, hapus'}</button>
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

// Tombol "Tambah metode" di kepala halaman membuka form lewat ?metode=baru.
function FormMetode({ awal, tutup, selesai }: { awal: Baris | null; tutup: () => void; selesai: (h: Hasil) => void }) {
  const asli = useMemo(() => (awal ? dariBaris(awal) : kosong()), [awal]);
  const [d, setD] = useState<DataMetode>(asli);
  const [galat, setGalat] = useState('');
  const [unggah, setUnggah] = useState('');
  const [jalan, mulai] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const berubah = JSON.stringify(d) !== JSON.stringify(asli);
  const set = (k: keyof DataMetode, v: string | boolean) => { setD((x) => ({ ...x, [k]: v })); setGalat(''); };

  const tutupAman = () => { if (jalan) return; if (berubah && !confirm('Perubahan belum disimpan. Tutup saja?')) return; router.replace('/admin?tab=metode', { scroll: false }); tutup(); };
  useEffect(() => { const esc = (e: KeyboardEvent) => e.key === 'Escape' && tutupAman(); document.addEventListener('keydown', esc); return () => document.removeEventListener('keydown', esc); });

  async function pilihGambar(file?: File) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return setGalat('Gambar maksimal 2 MB.');
    setUnggah('Mengunggah gambar…');
    const s = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const up = await s.storage.from('metode').upload(path, file);
    setUnggah('');
    if (up.error) return setGalat('Gagal unggah gambar: ' + up.error.message);
    set('gambar_url', s.storage.from('metode').getPublicUrl(path).data.publicUrl);
  }

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    mulai(async () => {
      const h = await simpanMetode(awal?.id ?? null, d);
      if (!h.ok) setGalat(h.pesan);
      else router.replace('/admin?tab=metode', { scroll: false });
      selesai(h);
    });
  };

  const bank = d.jenis === 'bank', ew = d.jenis === 'ewallet', qris = d.jenis === 'qris';
  return (
    <div className="d-drawer" role="dialog" aria-modal="true" aria-label={awal ? `Edit ${awal.nama}` : 'Tambah metode'}>
      <div className="d-drawer-luar" onClick={tutupAman} />
      <section>
        <header><h2>{awal ? `Edit ${awal.nama}` : 'Tambah metode'}</h2><button type="button" className="d-x" style={{ border: 0, background: 'none', cursor: 'pointer' }} aria-label="Tutup" onClick={tutupAman}><X size={20} strokeWidth={1.75} /></button></header>
        <form className="m-form mb-form" onSubmit={kirim} noValidate>
          <fieldset className="mb-jenis">
            <legend>Jenis</legend>
            {JENIS.map((j) => {
              const Ico = IKON_JENIS[j];
              return (
                <label key={j} className={d.jenis === j ? 'on' : undefined}>
                  <input type="radio" name="jenis" value={j} checked={d.jenis === j} onChange={() => setD((x) => { const bawaan = !x.nama || Object.values(SARAN).flat().includes(x.nama); return { ...x, jenis: j, nama: bawaan ? (j === 'qris' ? 'QRIS' : '') : x.nama }; })} />
                  <Ico size={20} strokeWidth={1.75} aria-hidden />{LABEL_JENIS[j]}
                </label>
              );
            })}
          </fieldset>

          <label><span>{LABEL_NAMA[d.jenis]} <i className="mb-req">*</i></span>
            <input className="m-in" list="saran-nama" value={d.nama} onChange={(e) => set('nama', e.target.value)} placeholder={SARAN[d.jenis][0] ?? 'misal: Transfer via Jago'} required maxLength={40} />
            <datalist id="saran-nama">{SARAN[d.jenis].map((x) => <option key={x} value={x} />)}</datalist>
          </label>

          {(bank || ew) && (
            <div className="m-grid">
              <label><span>{bank ? 'Nomor rekening' : 'Nomor HP'} <i className="mb-req">*</i></span><input className="m-in" inputMode="numeric" value={d.nomor} onChange={(e) => set('nomor', e.target.value)} placeholder={bank ? '1234567890' : '081234567890'} required /></label>
              <label><span>Atas nama <i className="mb-req">*</i></span><input className="m-in" value={d.atas_nama} onChange={(e) => set('atas_nama', e.target.value)} placeholder="Nama sesuai rekening" required /></label>
            </div>
          )}

          {qris && (
            <div className="mb-qris">
              <span className="mb-lbl">Gambar QRIS <i className="mb-req">*</i></span>
              <button type="button" className={`mb-drop${d.gambar_url ? ' ada' : ''}`} onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pilihGambar(e.dataTransfer.files[0]); }}>
                {d.gambar_url ? <img src={d.gambar_url} alt="Pratinjau QRIS" /> : <><ImageUp size={28} strokeWidth={1.75} aria-hidden /><b>Pilih atau seret gambar QRIS</b><small>JPG, PNG, atau WebP, maks 2 MB</small></>}
              </button>
              {d.gambar_url && <button type="button" className="btn out sm" style={{ justifySelf: 'start' }} onClick={() => fileRef.current?.click()}>Ganti gambar</button>}
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => pilihGambar(e.target.files?.[0])} />
              {unggah && <span className="m-muted">{unggah}</span>}
            </div>
          )}

          <label><span>Petunjuk bayar{d.jenis !== 'lainnya' ? <span className="m-muted" style={{ fontWeight: 500 }}> (opsional)</span> : <> <i className="mb-req">*</i></>}</span>
            <textarea className="m-in" value={d.petunjuk} onChange={(e) => set('petunjuk', e.target.value)} placeholder={qris ? 'Buka aplikasi bank atau e-wallet\nScan kode QRIS\nMasukkan nominal persis' : 'Buka aplikasi\nTransfer ke nomor di atas\nMasukkan nominal persis'} />
            <small className="m-muted" style={{ fontWeight: 500 }}>Satu langkah per baris, tampil berurutan di halaman bayar.</small>
          </label>

          <label className="mb-switch big">
            <input type="checkbox" checked={d.aktif} onChange={(e) => set('aktif', e.target.checked)} />
            <span aria-hidden="true" /><small>Tampil di checkout</small>
          </label>

          {galat && <p className="m-err" role="alert">{galat}</p>}
          <div className="mb-foot">
            <button type="button" className="btn out" onClick={tutupAman} disabled={jalan}>Batal</button>
            <button className="btn pri" disabled={jalan || !!unggah || (!!awal && !berubah)}>{jalan ? 'Menyimpan…' : awal ? 'Simpan' : 'Tambah metode'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
