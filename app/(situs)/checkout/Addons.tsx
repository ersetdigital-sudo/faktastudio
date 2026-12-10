'use client';
import { useEffect, useState } from 'react';
import { Check, PackagePlus } from 'lucide-react';
import { rupiah } from '../../config';

export type AddonPublik = { id: number; nama: string; deskripsi: string | null; harga: number };
type Pilihan = { nama: string; harga: number }[];

// Add-on terpilih dibagikan ke ringkasan & tombol bayar lewat event window (tanpa context, karena beda pohon server).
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

export function PilihAddon({ list }: { list: AddonPublik[] }) {
  const [dipilih, setDipilih] = useState<number[]>([]);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent<Pilihan>(EV, { detail: list.filter((a) => dipilih.includes(a.id)).map(({ nama, harga }) => ({ nama, harga })) }));
  }, [dipilih, list]);
  return (
    <fieldset className="c-met c-add">
      <legend>Tambahan <small>opsional</small></legend>
      {list.map((a) => {
        const on = dipilih.includes(a.id);
        return (
          <label key={a.id} className="c-addon">
            <input type="checkbox" name="addon" value={a.id} checked={on}
              onChange={() => setDipilih((d) => (on ? d.filter((x) => x !== a.id) : [...d, a.id]))} />
            <span className="c-addon-ico" aria-hidden>{on ? <Check size={18} strokeWidth={3} /> : <PackagePlus size={20} strokeWidth={1.75} />}</span>
            <span className="c-addon-txt"><b>{a.nama}</b>{a.deskripsi && <small>{a.deskripsi}</small>}</span>
            <span className="c-addon-harga">{a.harga ? `+${rupiah(a.harga)}` : 'Gratis'}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function TotalLive({ dasar }: { dasar: number }) {
  const p = usePilihan();
  return <>{rupiah(dasar + p.reduce((n, x) => n + x.harga, 0))}</>;
}

export function RincianAddon() {
  const p = usePilihan();
  return <>{p.map((x) => <p key={x.nama} className="c-add-row"><span>+ {x.nama}</span><b>{x.harga ? rupiah(x.harga) : 'Gratis'}</b></p>)}</>;
}
