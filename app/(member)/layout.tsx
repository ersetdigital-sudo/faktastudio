import type { Metadata } from 'next';
import './member.css';

export const metadata: Metadata = { title: 'Member · Fakta Studio', robots: { index: false, follow: false } };

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="m-bg">
      <header className="m-top"><div className="m-wrap row">
        <a className="logo" href="/"><span className="wm"><b>fakta</b><i>studio</i><em>Member</em></span></a>
      </div></header>
      <main className="m-wrap m-main">{children}</main>
    </div>
  );
}
