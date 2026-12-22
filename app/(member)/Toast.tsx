'use client';
import { useEffect, useState } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';

type Isi = { pesan: string; ok: boolean; id: number };

// Panggil dari komponen klien mana pun: toast('File tersimpan') atau toast('Gagal ...', false).
export const toast = (pesan: string, ok = true) => window.dispatchEvent(new CustomEvent('toast', { detail: { pesan, ok } }));

export function Toaster() {
  const [t, setT] = useState<Isi | null>(null);
  useEffect(() => {
    const dengar = (e: Event) => setT({ ...(e as CustomEvent<{ pesan: string; ok: boolean }>).detail, id: Date.now() });
    window.addEventListener('toast', dengar);
    return () => window.removeEventListener('toast', dengar);
  }, []);
  useEffect(() => { if (!t) return; const w = setTimeout(() => setT(null), t.ok ? 3200 : 6000); return () => clearTimeout(w); }, [t]);
  if (!t) return null;
  return (
    <div key={t.id} className={`mb-toast ${t.ok ? 'ok' : 'err'}`} role="status" aria-live="polite">
      {t.ok ? <CircleCheck size={20} strokeWidth={2} aria-hidden /> : <CircleAlert size={20} strokeWidth={2} aria-hidden />}
      <span>{t.pesan}</span>
    </div>
  );
}
