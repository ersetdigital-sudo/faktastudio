'use client';
import { useState } from 'react';
import { AudioLines, Bot, Check, CircleCheckBig, Info, Laptop } from 'lucide-react';

const PERLU = [
  { nama: 'Laptop atau PC', ket: 'Windows atau Mac chip Apple. Belum bisa dari HP.', Ico: Laptop },
  { nama: 'Claude berbayar', ket: 'Langganan terpisah, dibayar langsung ke Claude.', Ico: Bot },
  { nama: 'Suara', ket: 'Rekam suaramu sendiri, atau suara AI dengan biaya terpisah.', Ico: AudioLines },
];

// Cek kesiapan: hanya untuk pembeli sendiri, tidak dikirim dan tidak menghalangi pembelian.
export function Siap({ wa }: { wa: string }) {
  const [ada, setAda] = useState<string[]>([]);
  const kurang = PERLU.filter((p) => !ada.includes(p.nama)).map((p) => p.nama);
  const beres = !kurang.length;
  return (
    <section className="m-card k-siap">
      <h2>Yang perlu kamu siapkan</h2>
      <p className="m-muted">Tandai yang sudah kamu punya.</p>
      <div className="k-list">
        {PERLU.map(({ nama, ket, Ico }) => (
          <label key={nama}>
            <input type="checkbox" checked={ada.includes(nama)} onChange={() => setAda((a) => (a.includes(nama) ? a.filter((x) => x !== nama) : [...a, nama]))} />
            <span className="c-ico"><Ico size={20} strokeWidth={1.75} aria-hidden /></span>
            <span className="k-teks"><b>{nama}</b><small>{ket}</small></span>
            <span className="k-cek" aria-hidden><Check size={15} strokeWidth={3.25} /></span>
          </label>
        ))}
      </div>
      <p className={`k-hasil${beres ? ' ok' : ''}`} aria-live="polite">
        {beres ? <CircleCheckBig size={18} strokeWidth={2} aria-hidden /> : <Info size={18} strokeWidth={2} aria-hidden />}
        <span>{beres ? 'Lengkap. Kamu siap pakai Faktoon.' : ada.length ? <>Tinggal: {kurang.join(', ')}. <a href={wa} rel="noopener">Tanya dulu</a></> : <>Masih bingung? <a href={wa} rel="noopener">Tanya dulu lewat WhatsApp</a></>}</span>
      </p>
    </section>
  );
}
