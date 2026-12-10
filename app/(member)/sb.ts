import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Klien atas nama user yang login: semua query lewat RLS.
export async function sb() {
  const jar = await cookies();
  return createServerClient(URL, KEY, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* dipanggil dari server component: abaikan */ }
      },
    },
  });
}

// Ambil user + profil, atau lempar ke /masuk.
export async function wajibMasuk() {
  const s = await sb();
  const { data: { user } } = await s.auth.getUser();
  if (!user) redirect('/masuk');
  const { data: profil } = await s.from('profiles').select('nama, wa, role').eq('id', user.id).single();
  return { s, user, admin: profil?.role === 'admin', profil };
}

export async function wajibAdmin() {
  const r = await wajibMasuk();
  if (!r.admin) redirect('/akun');
  return r;
}
