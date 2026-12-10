import { BookOpen, Download, Eye, KeyRound, LayoutDashboard, Receipt, ScrollText } from 'lucide-react';
import { wajibMasuk } from '../sb';
import { Shell, type Menu } from '../Shell';
import { PRICE } from '../../config';

const MENU: [string, string, Menu[number]['Icon']][] = [
  ['/akun', 'Unduhan', Download], ['/akun/pesanan', 'Pesanan', Receipt], ['/akun/panduan', 'Panduan', BookOpen],
  ['/akun/lisensi', 'Lisensi', ScrollText], ['/akun/password', 'Ganti password', KeyRound],
];

// Data bersama semua halaman /akun. Admin = pratinjau baca-saja (pesanan contoh, tetap login admin).
export async function muatAkun() {
  const ctx = await wajibMasuk();
  const { s, user, admin } = ctx;
  const { data: orders } = await s.from('orders').select('id, produk, harga, status, created_at, paid_at').eq('user_id', user.id).order('created_at', { ascending: false });
  const pratinjau = admin && !orders?.length;
  const daftar = pratinjau ? [{ id: 0, produk: 'Fakta Studio V2 (contoh)', harga: PRICE, status: 'lunas', created_at: new Date().toISOString(), paid_at: null }] : orders ?? [];
  const aktif = pratinjau || daftar.some((o) => o.status === 'lunas');
  return { ...ctx, daftar, aktif, pratinjau };
}

export function AkunShell({ href, judul, sub, ctx, children }: { href: string; judul: string; sub?: string; ctx: Awaited<ReturnType<typeof muatAkun>>; children: React.ReactNode }) {
  const menu: Menu = MENU.map(([h, label, Icon]) => ({ href: h, label, Icon, aktif: h === href }));
  if (ctx.admin) menu.push({ href: '/admin', label: 'Panel admin', Icon: LayoutDashboard });
  return (
    <Shell menu={menu} judul={judul} sub={sub} email={ctx.user.email}>
      {ctx.pratinjau && <p className="m-ok d-preview"><Eye size={18} strokeWidth={1.75} aria-hidden />Mode pratinjau: begini tampilan pembeli yang sudah lunas. Pesanan cuma contoh, kamu tetap login sebagai admin.</p>}
      {children}
    </Shell>
  );
}
