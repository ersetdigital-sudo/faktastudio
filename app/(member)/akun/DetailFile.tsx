import { CheckCircle2, Download } from 'lucide-react';
import { baris, format, ikonKat, ukuranTeks, type FileRow } from './info';
import { WA_URL } from '../../config';

// Isi detail satu file (dipakai di drawer dan di halaman /akun/file/[id]).
export function DetailFile({ f }: { f: FileRow }) {
  const K = ikonKat(f.kategori);
  const isi = baris(f.isi), cara = baris(f.cara);
  return (
    <>
      <div className="d-file-h">
        <span className="d-file-ico"><K size={26} strokeWidth={1.75} aria-hidden /></span>
        <div className="d-chips">
          <span className="m-tag abu">{f.kategori}</span>
          {f.versi && <span className="m-tag abu">{f.versi}</span>}
          <span className="m-tag abu">{format(f.path)}</span>
          {f.ukuran && <span className="m-tag abu">{ukuranTeks(f.ukuran)}</span>}
        </div>
      </div>
      {f.deskripsi && <p className="d-file-desc">{f.deskripsi}</p>}
      <a className="btn pri d-dl-btn" href={`/unduh?id=${f.id}`}><Download size={18} strokeWidth={2} aria-hidden />Unduh {format(f.path)}{f.ukuran ? ` · ${ukuranTeks(f.ukuran)}` : ''}</a>
      {!!isi.length && (
        <div><h3 className="d-sub">Isinya</h3>
          <ul className="d-isi">{isi.map((x) => <li key={x}><CheckCircle2 size={18} strokeWidth={1.9} aria-hidden />{x}</li>)}</ul>
        </div>
      )}
      {!!cara.length && (
        <div><h3 className="d-sub">Cara pakai</h3>
          <ol className="d-step">{cara.map((x) => <li key={x}><span>{x}</span></li>)}</ol>
        </div>
      )}
      <p className="m-muted">Mentok? <a href={WA_URL} rel="noopener">Tanya via WhatsApp</a>.</p>
    </>
  );
}
