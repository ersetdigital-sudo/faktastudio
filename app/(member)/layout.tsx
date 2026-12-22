import type { Metadata } from 'next';
import './member.css';
import { Toaster } from './Toast';

export const metadata: Metadata = { title: 'Member', robots: { index: false, follow: false } };

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return <div className="m-bg">{children}<Toaster /></div>;
}
