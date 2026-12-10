import type { Metadata } from 'next';
import './member.css';

export const metadata: Metadata = { title: 'Member · Fakta Studio', robots: { index: false, follow: false } };

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return <div className="m-bg">{children}</div>;
}
