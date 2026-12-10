import './situs.css';
import Header from './Header';
import Footer from './Footer';

// Kerangka halaman publik: header + isi + footer. Member area (/masuk, /akun, /admin) punya layout sendiri.
export default function SitusLayout({ children }: { children: React.ReactNode }) {
  return (<><Header />{children}<Footer /></>);
}
