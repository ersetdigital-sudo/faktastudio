'use client';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// Kolom password dengan tombol mata untuk tampil/sembunyikan.
export function InputPassword(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [lihat, setLihat] = useState(false);
  return (
    <span className="m-pw">
      <input {...props} className="m-in" type={lihat ? 'text' : 'password'} />
      <button type="button" onClick={() => setLihat((v) => !v)} aria-label={lihat ? 'Sembunyikan password' : 'Tampilkan password'} aria-pressed={lihat} title={lihat ? 'Sembunyikan password' : 'Tampilkan password'}>
        {lihat ? <EyeOff size={20} strokeWidth={1.75} aria-hidden /> : <Eye size={20} strokeWidth={1.75} aria-hidden />}
      </button>
    </span>
  );
}
