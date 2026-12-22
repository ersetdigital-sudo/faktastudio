'use client';
import { useEffect } from 'react';

// Semua interaksi halaman: muncul saat scroll, angka naik, video main saat terlihat,
// tombol suara, galeri cover, tab prompt, dan tombol salin.
export default function Interaktif() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasIO = 'IntersectionObserver' in window;
    const cleanups: (() => void)[] = [];

    const rvs = document.querySelectorAll<HTMLElement>('.rv');
    if (hasIO && !reduce) {
      const rvObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      rvs.forEach((el) => rvObs.observe(el));
      const t = setTimeout(() => rvs.forEach((el) => el.classList.add('in')), 2500);
      cleanups.push(() => { rvObs.disconnect(); clearTimeout(t); });
    } else rvs.forEach((el) => el.classList.add('in'));

    if (hasIO && !reduce) {
      const count = (el: HTMLElement) => {
        const t = +(el.dataset.n || 0), d = 900, s = performance.now();
        const f = (n: number) => { const p = Math.min(1, (n - s) / d); el.textContent = String(Math.round(t * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(f); };
        requestAnimationFrame(f);
      };
      const nObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { count(e.target as HTMLElement); nObs.unobserve(e.target); } }), { threshold: 0.6 });
      document.querySelectorAll<HTMLElement>('[data-n]').forEach((el) => nObs.observe(el));
      cleanups.push(() => nObs.disconnect());
    }

    const vids = Array.from(document.querySelectorAll<HTMLVideoElement>('video.auto'));
    if (hasIO) {
      const vObs = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting && !reduce) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }), { threshold: 0.45 });
      vids.forEach((v) => vObs.observe(v));
      cleanups.push(() => vObs.disconnect());
    }

    const on = (el: Element | null, ev: string, fn: (e: Event) => void) => { if (!el) return; el.addEventListener(ev, fn); cleanups.push(() => el.removeEventListener(ev, fn)); };

    document.querySelectorAll<HTMLButtonElement>('.snd').forEach((b) => on(b, 'click', () => {
      const v = b.parentElement!.querySelector('video')!;
      vids.forEach((o) => { if (o !== v) { o.muted = true; const ob = o.parentElement!.querySelector('.snd'); if (ob) ob.textContent = 'Nyalakan suara'; } });
      v.muted = !v.muted;
      if (!v.muted) v.play().catch(() => {});
      b.textContent = v.muted ? 'Nyalakan suara' : 'Matikan suara';
    }));

    const strip = document.querySelector<HTMLElement>('.strip');
    if (strip) {
      const go = (d: number) => strip.scrollBy({ left: d * strip.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
      document.querySelectorAll<HTMLElement>('.arrow').forEach((b) => on(b, 'click', () => go(+(b.dataset.d || 1))));
      on(strip, 'keydown', (e) => { const k = (e as KeyboardEvent).key; if (k === 'ArrowRight') go(1); if (k === 'ArrowLeft') go(-1); });
    }

    // tab prompt awal / revisi
    const tabs = document.querySelectorAll<HTMLButtonElement>('[role=tab]');
    const pick = (t: HTMLButtonElement) => {
      // hanya tab dalam tablist yang sama (halaman punya lebih dari satu grup tab)
      tabs.forEach((x) => { if (x.closest('[role=tablist]') !== t.closest('[role=tablist]')) return; const sel = x === t; x.setAttribute('aria-selected', String(sel)); x.tabIndex = sel ? 0 : -1; const pan = document.getElementById(x.getAttribute('aria-controls')!)!; pan.hidden = !sel; if (!sel) pan.querySelectorAll('video').forEach((v) => v.pause()); });
    };
    tabs.forEach((t) => {
      on(t, 'click', () => pick(t));
      on(t, 'keydown', (e) => { const k = (e as KeyboardEvent).key; if (k === 'ArrowRight' || k === 'ArrowLeft') { const g = Array.from(t.closest('[role=tablist]')!.querySelectorAll<HTMLButtonElement>('[role=tab]')); const j = g.indexOf(t); const n = g[(j + (k === 'ArrowRight' ? 1 : g.length - 1)) % g.length]; pick(n); n.focus(); } });
    });
    document.querySelectorAll('[role=tablist]').forEach((l) => { const f = l.querySelector<HTMLButtonElement>('[role=tab]'); if (f) pick(f); });

    // tombol salin
    document.querySelectorAll<HTMLButtonElement>('.copy').forEach((b) => on(b, 'click', async () => {
      const txt = b.closest('.pr')!.querySelector('code')!.textContent || '';
      try { await navigator.clipboard.writeText(txt); b.textContent = 'Tersalin'; }
      catch { const r = document.createRange(); r.selectNodeContents(b.closest('.pr')!.querySelector('code')!); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); b.textContent = 'Blok, lalu salin'; }
      setTimeout(() => { b.textContent = 'Salin'; }, 1600);
    }));

    // tombol play besar di kartu template
    document.querySelectorAll<HTMLButtonElement>('.vplay').forEach((b) => on(b, 'click', () => {
      const v = b.parentElement!.querySelector('video')!;
      v.controls = true; b.hidden = true; v.play().catch(() => {});
    }));

    // satu video bersuara pada satu waktu
    const onPlay = (e: Event) => {
      const t = e.target as HTMLVideoElement;
      if (!t.controls) return;
      document.querySelectorAll('video').forEach((v) => { if (v !== t) v.pause(); });
    };
    document.addEventListener('play', onPlay, true);
    cleanups.push(() => document.removeEventListener('play', onPlay, true));

    // tombol beli melayang di HP: muncul setelah hero, hilang saat bagian harga atau footer terlihat
    const sb = document.querySelector('.sticky-buy');
    const hero = document.querySelector('.hero');
    const harga = document.getElementById('harga');
    const foot = document.querySelector('.foot');
    if (sb && hero && harga && hasIO) {
      let pastHero = false, atPrice = false, atFoot = false;
      const upd = () => sb.classList.toggle('on', pastHero && !atPrice && !atFoot);
      const o1 = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; upd(); });
      const o2 = new IntersectionObserver(([e]) => { atPrice = e.isIntersecting; upd(); });
      const o3 = new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; upd(); });
      o1.observe(hero); o2.observe(harga); if (foot) o3.observe(foot);
      cleanups.push(() => { o1.disconnect(); o2.disconnect(); o3.disconnect(); });
    }

    // tombol kembali ke atas: muncul setelah lewat hero
    const ka = document.querySelector('.ke-atas');
    const awal = document.querySelector('.hero');
    if (ka && awal && hasIO) {
      const o = new IntersectionObserver(([e]) => ka.classList.toggle('on', !e.isIntersecting));
      o.observe(awal);
      cleanups.push(() => o.disconnect());
    }

    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
