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

// Sesi cepat: token diverifikasi lokal (kunci ES256 publik, di-cache), tanpa bolak-balik ke server auth.
export async function sesi() {
  const s = await sb();
  const { data } = await s.auth.getClaims();
  const c = data?.claims;
  if (!c?.sub) redirect('/masuk');
  return { s, user: { id: c.sub, email: c.email as string | undefined } };
}

export const ambilProfil = (s: Awaited<ReturnType<typeof sb>>, id: string) =>
  s.from('profiles').select('nama, wa, role').eq('id', id).single().then((r) => r.data);

// Ambil user + profil, atau lempar ke /masuk.
export async function wajibMasuk() {
  const { s, user } = await sesi();
  const profil = await ambilProfil(s, user.id);
  return { s, user, admin: profil?.role === 'admin', profil };
}

export async function wajibAdmin() {
  const r = await wajibMasuk();
  if (!r.admin) redirect('/akun');
  return r;
}
