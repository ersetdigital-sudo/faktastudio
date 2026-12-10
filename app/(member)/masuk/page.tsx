import { masuk } from '../aksi';
import { WA_NUMBER } from '../../config';

export default async function Masuk({ searchParams }: { searchParams: Promise<{ salah?: string }> }) {
  const { salah } = await searchParams;
  const lupa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo kak, saya lupa password member Fakta Studio. Email saya: ')}`;
  return (
    <section className="m-card m-auth">
      <h2>Masuk member</h2>
      <p className="m-muted" style={{ marginBottom: 14 }}>Pakai email dan password yang dikirim lewat WhatsApp setelah pembayaran.</p>
      {salah && <p className="m-err" style={{ marginBottom: 12 }}>Email atau password salah. Coba lagi ya.</p>}
      <form action={masuk} className="m-form">
        <label>Email<input className="m-in" name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input className="m-in" name="password" type="password" autoComplete="current-password" required /></label>
        <button className="btn pri">Masuk</button>
      </form>
      <p className="m-muted" style={{ marginTop: 14 }}>Lupa password atau belum dapat akun? <a href={lupa} rel="noopener">Chat WhatsApp</a></p>
    </section>
  );
}
