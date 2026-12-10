// Cover identitas per skill: ilustrasi (gambar, tanpa teks) + teks HTML yang bisa diubah per skill.
// Skill baru: tambah entri di COVER dengan kunci = slug (gambar di public/media, teks di sini).

type Cover = { pill: string; judul: [string, string]; sub: string; ilus?: string };

export const COVER: Record<string, Cover> = {
  'fakta-studio': {
    pill: 'Skill', judul: ['Skill', 'Fakta Studio'],
    sub: 'Riset bersumber sampai video 9:16, cover, dan caption dalam satu skill.',
    ilus: '/media/cover-fakta-studio-ilus.webp',
  },
};

export function CoverSkill({ slug, nama }: { slug: string; nama: string }) {
  const c = COVER[slug] ?? { pill: 'Skill', judul: ['Skill', nama] as [string, string], sub: 'Skill Claude Code dari Fakta Studio.' };
  return (
    <div className="cv" role="img" aria-label={`Cover skill ${nama}`}>
      {c.ilus && <img className="cv-ilus" src={c.ilus} alt="" width={721} height={704} loading="lazy" />}
      <div className="cv-txt">
        <span className="cv-pill">{c.pill}</span>
        <b className="cv-j">{c.judul[0]}<br />{c.judul[1]}</b>
        <i className="cv-garis" aria-hidden="true" />
        <span className="cv-sub">{c.sub}</span>
      </div>
    </div>
  );
}
