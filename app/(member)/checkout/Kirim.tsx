'use client';
import { useFormStatus } from 'react-dom';

export function Kirim() {
  const { pending } = useFormStatus();
  return <button className="btn lime lg" disabled={pending}>{pending ? 'Membuat pesanan…' : 'Buat pesanan & lihat cara bayar'}</button>;
}
