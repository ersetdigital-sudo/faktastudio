'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Tombol Esc menutup drawer (kembali ke URL tanpa parameter detail, posisi scroll tetap).
export function EscTutup({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') router.push(href, { scroll: false }); };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [href, router]);
  return null;
}
