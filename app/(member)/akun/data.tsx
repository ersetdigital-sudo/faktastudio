import Link from 'next/link';
import { ArrowLeft, BookOpen, Download, Eye, KeyRound, Receipt, ScrollText } from 'lucide-react';
import { ambilProfil, sesi } from '../sb';
import { Shell, type Menu } from '../Shell';
import { PRICE } from '../../config';

const MENU: [string, string, Menu[number]['Icon']][] = [
  ['/akun', 'Unduhan', Download], ['/akun/pesanan', 'Pesanan', Receipt], ['/akun/panduan', 'Panduan', BookOpen],
  ['/akun/lisensi', 'Lisensi', ScrollText], ['/akun/password', 'Ganti password', KeyRound],
];

// Data bersama semua halaman /akun (profil + pesanan diambil paralel).
// Admin = pratinjau baca-saja: data pembeli contoh, menu admin disembunyikan, ada tombol kembali.
export async function muatAkun() {
  const { s, user } = await sesi();
  const [profil, { data: orders }] = await Promise.all([
    ambilProfil(s, user.id),
    s.from('orders').select('id, produk, harga, status, created_at, paid_at').eq('user_id', user.id).order('created_at', { ascending: false }),
  ]);
  const admin = profil?.role === 'admin';
  const pratinjau = admin && !orders?.length;
  const daftar = pratinjau ? [{ id: 0, produk: 'Fakta Studio V2', harga: PRICE, status: 'lunas', created_at: new Date().toISOString(), paid_at: null }] : orders ?? [];
  const aktif = pratinjau || daftar.some((o) => o.status === 'lunas');
  const nama = pratinjau ? 'Pembeli Contoh' : profil?.nama || 'kak';
  return { s, user, admin, profil, daftar, aktif, pratinjau, nama };
}

export function AkunShell({ href, judul, sub, ctx, children }: { href: string; judul: string; sub?: string; ctx: Awaited<ReturnType<typeof muatAkun>>; children: React.ReactNode }) {
  const menu: Menu = MENU.map(([h, label, Icon]) => ({ href: h, label, Icon, aktif: h === href }));
  return (
    <>
      {ctx.pratinjau && (
        <div className="d-pv">
          <span><Eye size={18} strokeWidth={1.9} aria-hidden /><b>Pratinjau pelanggan</b><small>Data contoh, begini yang dilihat pembeli yang sudah lunas</small></span>
          <Link className="btn lime sm" href="/admin"><ArrowLeft size={16} strokeWidth={2} aria-hidden />Kembali ke admin</Link>
        </div>
      )}
      <Shell menu={menu} judul={judul} sub={sub} email={ctx.pratinjau ? 'pembeli@contoh.com' : ctx.user.email} keluar={!ctx.pratinjau}>
        {children}
      </Shell>
    </>
  );
}
