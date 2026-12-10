'use client';
import { useEffect, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { rupiah } from '../../config';
import { ikonAddon } from '../../addon-ikon';

export type AddonPublik = { id: number; nama: string; deskripsi: string | null; harga: number; ikon: string | null; gambar_url: string | null; badge: string | null };
type Pilihan = { nama: string; harga: number }[];

// Add-on terpilih dibagikan ke ringkasan & tombol bayar lewat event window (beda pohon komponen server).
const EV = 'fs-addon';
function usePilihan() {
  const [p, setP] = useState<Pilihan>([]);
  useEffect(() => {
    const f = (e: Event) => setP((e as CustomEvent<Pilihan>).detail);
    window.addEventListener(EV, f);
    return () => window.removeEventListener(EV, f);
  }, []);
  return p;
}

// Isi kartu (dipakai juga untuk pratinjau di admin).
export function IsiKartuAddon({ a, on }: { a: Pick<AddonPublik, 'nama' | 'deskripsi' | 'harga' | 'ikon' | 'gambar_url' | 'badge'>; on: boolean }) {
  const Ico = ikonAddon(a.ikon);
  return (
    <>
      {a.badge && <span className="c-ao-badge">{a.badge}</span>}
      <span className="c-ao-vis" aria-hidden>{a.gambar_url ? <img src={a.gambar_url} alt="" /> : <Ico size={26} strokeWidth={1.75} />}</span>
      <span className="c-ao-txt"><b>{a.nama || 'Nama add-on'}</b>{a.deskripsi && <small>{a.deskripsi}</small>}</span>
      <span className="c-ao-kanan">
        <span className="c-ao-harga">{a.harga ? `+${rupiah(a.harga)}` : 'Gratis'}</span>
        <span className="c-ao-cek" aria-hidden>{on && <Check size={16} strokeWidth={3.25} />}</span>
      </span>
    </>
  );
}

export function PilihAddon({ list }: { list: AddonPublik[] }) {
  const [dipilih, setDipilih] = useState<number[]>([]);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent<Pilihan>(EV, { detail: list.filter((a) => dipilih.includes(a.id)).map(({ nama, harga }) => ({ nama, harga })) }));
  }, [dipilih, list]);
  return (
    <fieldset className="c-ao">
      <legend className="c-ao-head">
        <span className="c-ao-tag"><Sparkles size={14} strokeWidth={2.25} aria-hidden />Add-Ons</span>
        <span className="c-ao-judul">Lengkapi paketmu</span>
        <span className="c-ao-sub">Opsional. Centang yang kamu butuh, total langsung menyesuaikan.</span>
      </legend>
      <div className="c-ao-list">
        {list.map((a) => {
          const on = dipilih.includes(a.id);
          return (
            <label key={a.id} className={`c-ao-card${a.badge ? ' ada-badge' : ''}`}>
              <input type="checkbox" name="addon" value={a.id} checked={on}
                onChange={() => setDipilih((d) => (on ? d.filter((x) => x !== a.id) : [...d, a.id]))} />
              <IsiKartuAddon a={a} on={on} />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function TotalLive({ dasar }: { dasar: number }) {
  const p = usePilihan();
  const t = dasar + p.reduce((n, x) => n + x.harga, 0);
  return <span key={t} className="c-pulse">{rupiah(t)}</span>;
}

export function RincianAddon() {
  const p = usePilihan();
  if (!p.length) return null;
  const sub = p.reduce((n, x) => n + x.harga, 0);
  return (
    <>
      {p.map((x) => <p key={x.nama} className="c-ao-row"><span><Sparkles size={13} strokeWidth={2.25} aria-hidden />{x.nama}</span><b>{x.harga ? rupiah(x.harga) : 'Gratis'}</b></p>)}
      <p className="c-ao-sum"><span>Subtotal Add-Ons</span><b>{rupiah(sub)}</b></p>
    </>
  );
}
