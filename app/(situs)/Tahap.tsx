'use client';
import { useEffect, useRef, useState } from 'react';
import { Captions, Check, Clapperboard, Image as Gambar, PenLine, Search, Share2, type LucideIcon } from 'lucide-react';

// Enam pekerjaan di balik satu video: berantakan kalau sendiri, beres satu per satu kalau pakai Faktoon.
// Mulai dari "berantakan", lalu beres sendiri saat terlihat. Tombol di atas untuk membandingkan ulang.
const kerja: [LucideIcon, string, string, string][] = [
  [Search, 'Riset', 'Baca sana-sini, masih ragu benar atau nggak', 'Dicek ke sumber asli'],
  [PenLine, 'Naskah', 'Faktanya ada, merangkainya susah', 'Siap diisi suara'],
  [Captions, 'Subtitle', 'Ditempel manual kata per kata', 'Otomatis pas sama suara'],
  [Clapperboard, 'Animasi', 'Belajar software edit dulu', 'Digambar otomatis'],
  [Gambar, 'Cover', 'Bikin ulang tiap video', 'Tiga pilihan, tinggal pilih'],
  [Share2, 'Caption', 'Ditulis beda tiap platform', 'Siap tempel'],
];

export default function Tahap() {
  const [beres, setBeres] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const disentuh = useRef(false);

  useEffect(() => {
    let t = 0;
    const o = new IntersectionObserver(([e]) => {
      window.clearTimeout(t);
      if (e.isIntersecting && !disentuh.current) t = window.setTimeout(() => { if (!disentuh.current) setBeres(true); }, 1400);
      if (!e.isIntersecting) video.current?.pause();
    }, { threshold: 0.35 });
    if (kotak.current) o.observe(kotak.current);
    return () => { o.disconnect(); window.clearTimeout(t); };
  }, []);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (beres && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); else v.pause();
  }, [beres]);
  const pilih = (x: boolean) => { disentuh.current = true; setBeres(x); };

  return (
    <div className={`kj${beres ? ' beres' : ''}`} ref={kotak}>
      <div className="kj-pilih" role="group" aria-label="Bandingkan cara bikin video">
        <button type="button" aria-pressed={!beres} onClick={() => pilih(false)}>Kerjain sendiri</button>
        <button type="button" aria-pressed={beres} onClick={() => pilih(true)}>Pakai Faktoon</button>
      </div>
      <div className="kj-panggung">
        <div className="kj-hp">
          <video ref={video} src="/media/spons.mp4" poster="/media/cover-spons.webp" muted loop playsInline preload="none" aria-label="Contoh hasil: video soal spons dimikrowave" />
          <span>{beres ? 'Siap upload' : 'Belum jadi'}</span>
        </div>
        <ul>
          {kerja.map(([I, t, a, b], i) => (
            <li key={t} style={{ '--i': i } as React.CSSProperties}>
              <I size={22} strokeWidth={2.2} aria-hidden="true" />
              <div><h3>{t}</h3><p className="kj-a">{a}</p><p className="kj-b">{b}</p></div>
              <i className="kj-cek" aria-hidden="true"><Check size={14} strokeWidth={4} /></i>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
