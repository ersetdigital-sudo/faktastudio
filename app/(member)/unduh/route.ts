import { NextResponse, type NextRequest } from 'next/server';
import { sb } from '../sb';

// Link unduh 60 detik. RLS tabel & storage yang memastikan hanya pembeli lunas (atau admin) yang dapat.
export async function GET(req: NextRequest) {
  const s = await sb();
  const { data: f } = await s.from('unduhan').select('path').eq('id', Number(req.nextUrl.searchParams.get('id'))).single();
  if (!f) return NextResponse.redirect(new URL('/akun', req.url));
  const nama = f.path.replace(/^\d{13}-/, ''); // buang cap waktu dari Klien.tsx, supaya pembeli dapat nama aslinya
  const { data, error } = await s.storage.from('paket').createSignedUrl(f.path, 60, { download: nama });
  if (error || !data) return new NextResponse('File belum bisa diunduh. Coba lagi atau hubungi admin.', { status: 403 });
  return NextResponse.redirect(data.signedUrl);
}
