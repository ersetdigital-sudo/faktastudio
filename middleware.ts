import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

// Menyegarkan sesi login. Hanya jalan di halaman member, landing tidak tersentuh.
export async function middleware(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const s = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await s.auth.getClaims(); // menyegarkan sesi bila token kedaluwarsa
  // Belum login: langsung alihkan di sini (cepat, tanpa memuat halaman dulu).
  if (!data?.claims && /^\/(akun|admin)/.test(req.nextUrl.pathname)) return NextResponse.redirect(new URL('/masuk', req.url));
  return res;
}

export const config = { matcher: ['/masuk', '/akun/:path*', '/admin', '/unduh'] };
