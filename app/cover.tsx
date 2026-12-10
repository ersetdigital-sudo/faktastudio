// Cover identitas per skill (SVG, tanpa file gambar). Skill baru: tambah fungsi di COVER dengan kunci = slug.
// Semua cover pakai kerangka yang sama (warna situs, logo, nama skill) supaya katalog tetap seragam.

function Kerangka({ nama, tag, children, id }: { nama: string; tag: string; children: React.ReactNode; id: string }) {
  return (
    <svg viewBox="0 0 800 500" role="img" aria-label={`Cover skill ${nama}`} preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a3fc4" /><stop offset="1" stopColor="#2a1870" /></linearGradient>
        <pattern id={`${id}-dot`} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" opacity=".09" /></pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <rect width="800" height="500" fill={`url(#${id}-dot)`} />
      <circle cx="720" cy="70" r="150" fill="#d6f36a" opacity=".12" />
      {/* logo */}
      <g transform="translate(48 44)">
        <rect width="48" height="48" rx="14" fill="#fff" />
        <path d="M19.5 15.8v16.4c0 1.1 1.2 1.8 2.2 1.2l12.7-8.2c.9-.6.9-1.8 0-2.4L21.7 14.6c-1-.6-2.2.1-2.2 1.2z" fill="#4b32a8" />
        <circle cx="39" cy="10" r="6" fill="#d6f36a" stroke="#4b32a8" strokeWidth="2.5" />
      </g>
      <text x="48" y="292" fill="#fff" style={{ font: '800 64px Poppins, system-ui, sans-serif', letterSpacing: '-1.5px' }}>{nama}</text>
      <g transform="translate(48 326)">
        <rect width={tag.length * 12.5 + 36} height="40" rx="20" fill="#d6f36a" />
        <text x="18" y="26.5" fill="#1a1236" style={{ font: '700 18px Poppins, system-ui, sans-serif' }}>{tag}</text>
      </g>
      {children}
    </svg>
  );
}

// Fakta Studio: HP 9:16 berisi kartu fakta + subtitle, simbol "video fakta bersumber".
function FaktaStudio() {
  return (
    <Kerangka id="fs" nama="Fakta Studio" tag="Video fakta 9:16">
      <text x="50" y="420" fill="#cfc6f2" style={{ font: '600 19px "Be Vietnam Pro", system-ui, sans-serif' }}>Riset bersumber → naskah → video → cover</text>
      <g transform="translate(548 52) rotate(6)">
        <rect x="-8" y="-8" width="196" height="372" rx="34" fill="#1a1236" />
        <rect width="180" height="356" rx="27" fill="#f7f6fb" />
        <rect x="64" y="10" width="52" height="10" rx="5" fill="#1a1236" />
        {/* kartu fakta */}
        <rect x="16" y="40" width="148" height="34" rx="10" fill="#4b32a8" />
        <text x="90" y="63" textAnchor="middle" fill="#fff" style={{ font: '800 15px Poppins, system-ui, sans-serif' }}>FAKTA #1</text>
        <circle cx="90" cy="148" r="52" fill="#d6f36a" />
        <text x="90" y="166" textAnchor="middle" fill="#1a1236" style={{ font: '800 50px Poppins, system-ui, sans-serif' }}>?!</text>
        <rect x="22" y="222" width="136" height="12" rx="6" fill="#1a1236" />
        <rect x="38" y="242" width="104" height="12" rx="6" fill="#1a1236" opacity=".35" />
        {/* subtitle */}
        <rect x="16" y="278" width="148" height="30" rx="8" fill="#1a1236" />
        <rect x="28" y="289" width="58" height="8" rx="4" fill="#d6f36a" /><rect x="92" y="289" width="58" height="8" rx="4" fill="#fff" opacity=".8" />
        <rect x="16" y="322" width="148" height="6" rx="3" fill="#e2def0" /><rect x="16" y="322" width="92" height="6" rx="3" fill="#4b32a8" />
      </g>
      {/* lencana sumber */}
      <g transform="translate(296 323)">
        <rect width="150" height="46" rx="23" fill="#fff" stroke="#1a1236" strokeWidth="3" />
        <circle cx="24" cy="23" r="11" fill="#4b32a8" /><path d="M18.5 23.2l3.8 3.6 7-7.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="44" y="29.5" fill="#1a1236" style={{ font: '700 16px Poppins, system-ui, sans-serif' }}>Bersumber</text>
      </g>
    </Kerangka>
  );
}

export const COVER: Record<string, () => React.ReactElement> = { 'fakta-studio': FaktaStudio };
export function CoverSkill({ slug, nama }: { slug: string; nama: string }) {
  const C = COVER[slug];
  return C ? <C /> : <Kerangka id={slug} nama={nama} tag="Skill Claude Code">{null}</Kerangka>;
}
