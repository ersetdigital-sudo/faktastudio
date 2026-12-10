import { createClient } from '@supabase/supabase-js';

// Dipanggil Vercel Cron tiap hari supaya project Supabase (paket Free) tidak dijeda karena 7 hari tanpa aktivitas.
// Query ringan pakai kunci publik; RLS tetap berlaku, jadi tidak ada data yang terbaca atau dibocorkan.
export const dynamic = 'force-dynamic';

export async function GET() {
  const s = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } });
  const { error } = await s.from('unduhan').select('id', { head: true, count: 'exact' });
  return Response.json({ ok: !error, waktu: new Date().toISOString() }, { status: error ? 500 : 200 });
}
