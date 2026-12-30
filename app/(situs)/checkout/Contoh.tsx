'use client';
import { useEffect, useRef, useState } from 'react';
import { Eye, Play } from 'lucide-react';

const CONTOH = [
  { gaya: 'Geng', judul: 'Jangan kupas durian pake itu', src: 'durian-budi.mp4', poster: 'cover-durian-budi.webp', bukti: 'Lebih dari 900 ribu tayangan di Instagram' },
  { gaya: 'Kartun', judul: 'Begadang dan otak', src: 'begadang-hemat.mp4', poster: 'cover-begadang.webp' },
  { gaya: 'Ilustrasi', judul: 'Kenapa susah berhenti scroll?', src: 'short-terang-suara-hemat.mp4', poster: 'cover-scroll-terang.webp' },
];

// Video baru diunduh setelah ditekan (preload none), supaya checkout tetap ringan di HP.
export function Contoh() {
  const [i, setI] = useState(0);
  const [main, setMain] = useState(false);
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (main) v.current?.play().catch(() => { /* ditolak browser: tombol bawaan tetap ada */ }); }, [i, main]);
  const c = CONTOH[i];
  return (
    <div className="k-contoh">
      <div className="k-layar">
        <video key={c.src} ref={v} src={`/media/${c.src}`} poster={`/media/${c.poster}`} playsInline preload="none" controls={main} aria-label={`Contoh gaya ${c.gaya}: ${c.judul}`} />
        {!main && <button type="button" className="k-putar" aria-label={`Putar video: ${c.judul}`} onClick={() => setMain(true)}><Play size={24} strokeWidth={2.5} fill="currentColor" aria-hidden /></button>}
      </div>
      <div className="k-info">
        <h2>Video begini yang bisa kamu bikin</h2>
        <p className="k-judul"><b>{c.judul}</b>{c.bukti && <span><Eye size={16} strokeWidth={2} aria-hidden />{c.bukti}</span>}</p>
        <div className="k-gaya" role="group" aria-label="Pilih gaya video">
          {CONTOH.map((x, n) => (
            <button key={x.src} type="button" aria-pressed={n === i} onClick={() => { setI(n); setMain(true); }}>
              <img src={`/media/${x.poster}`} alt="" width="54" height="96" loading="lazy" decoding="async" /><span>{x.gaya}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
