import { InputPassword } from '../../InputPassword';
import { muatAkun, AkunShell } from '../data';
import { gantiPassword } from '../../aksi';

const PW: Record<string, [string, string]> = { ok: ['m-ok', 'Password sudah diganti.'], pendek: ['m-err', 'Password minimal 8 karakter.'], gagal: ['m-err', 'Gagal ganti password, coba lagi.'] };

export default async function Password({ searchParams }: { searchParams: Promise<{ pw?: string }> }) {
  const ctx = await muatAkun();
  const pw = PW[(await searchParams).pw ?? ''];
  return (
    <AkunShell href="/akun/password" ctx={ctx} judul="Ganti password" sub="Pakai minimal 8 karakter yang gampang kamu ingat">
      <section className="m-card" id="password">
                {pw && <p className={pw[0]} style={{ marginBottom: 12 }}>{pw[1]}</p>}
        <form action={gantiPassword} className="m-form">
          <label>Password baru (minimal 8 karakter)<InputPassword name="password" minLength={8} autoComplete="new-password" required /></label>
          <button className="btn out">Simpan password</button>
        </form>
      </section>
    </AkunShell>
  );
}
