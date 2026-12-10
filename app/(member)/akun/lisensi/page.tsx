import { muatAkun, AkunShell } from '../data';

export default async function Lisensi() {
  const ctx = await muatAkun();
  return (
    <AkunShell href="/akun/lisensi" ctx={ctx} judul="Lisensi" sub="Hal yang perlu kamu tahu soal alat dan aset">
      <section className="m-card" id="lisensi">
                <ul>
          <li><b>Remotion:</b> gratis untuk perorangan dan perusahaan maksimal 3 orang. Tim lebih besar butuh lisensi perusahaan. Cek remotion.dev/license.</li>
          <li><b>ElevenLabs:</b> paket gratis tidak boleh untuk konten komersial.</li>
          <li><b>Prinsip penyutradaraan</b> diadaptasi dari video-director oleh win4r (MIT).</li>
          <li><b>Font di template</b> Montserrat dan JetBrains Mono, SIL OFL 1.1.</li>
          <li><b>Model Tripo</b> (opsional) milik pembuatnya dan tidak ikut paket.</li>
          <li>Teks lisensi lengkap ada di folder <b>LISENSI</b> dalam paket.</li>
        </ul>
      </section>
    </AkunShell>
  );
}
