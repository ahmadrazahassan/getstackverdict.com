/*
 * Flat spot illustrations in the brand palette (see docs/02_IMAGE_PROMPTS.md §4.3).
 * Literal objects, no gradients, transparent background. IDs match the image prompt library.
 */
const B = "#0A65FC";
const LB = "#B3CFFF";
const PB = "#F3F7FF";
const INK = "#1D1D1F";
const G = "#5DE372";
const SH = "#E3E8F2";

type P = { className?: string };

/** S-05 Hands-on testing: laptop, stopwatch, notebook */
export function IllTesting({ className }: P) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <ellipse cx="100" cy="146" rx="78" ry="8" fill={SH} />
      <rect x="34" y="40" width="104" height="70" rx="6" fill={INK} />
      <rect x="40" y="46" width="92" height="58" rx="3" fill={PB} />
      <rect x="47" y="54" width="34" height="6" rx="2" fill={B} />
      <rect x="47" y="66" width="78" height="4" rx="2" fill={LB} />
      <rect x="47" y="74" width="62" height="4" rx="2" fill={LB} />
      <rect x="47" y="86" width="20" height="12" rx="2" fill={LB} />
      <rect x="71" y="80" width="20" height="18" rx="2" fill={B} />
      <rect x="95" y="74" width="20" height="24" rx="2" fill={G} />
      <path d="M24 112h124l-8 10H32z" fill={INK} />
      <circle cx="160" cy="72" r="22" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="156" y="44" width="8" height="6" rx="1.5" fill={INK} />
      <path d="M160 72V58" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <path d="M160 72l9 6" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="128" y="112" width="44" height="30" rx="3" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d="M134 122l3 3 5-6M134 133l3 3 5-6" stroke={G} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="146" y="121" width="20" height="3" rx="1.5" fill={LB} />
      <rect x="146" y="132" width="16" height="3" rx="1.5" fill={LB} />
    </svg>
  );
}

/** S-06 Price verification: tag, calendar check, magnifier */
export function IllPricing({ className }: P) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <ellipse cx="100" cy="146" rx="74" ry="8" fill={SH} />
      <rect x="104" y="30" width="66" height="66" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <rect x="104" y="30" width="66" height="16" rx="6" fill={B} />
      <rect x="104" y="40" width="66" height="6" fill={B} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => <rect key={`${r}-${c}`} x={112 + c * 14} y={54 + r * 12} width="9" height="7" rx="1.5" fill={r === 1 && c === 2 ? G : LB} />),
      )}
      <path d="M44 58l34-22 34 30-36 42-34-30z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="62" cy="58" r="5" fill={PB} stroke={INK} strokeWidth="2" />
      <path d="M68 84l12-14M76 92l18-20" stroke={B} strokeWidth="5" strokeLinecap="round" />
      <path d="M30 40c6-14 22-20 30-16" stroke={INK} strokeWidth="2" fill="none" />
      <circle cx="132" cy="114" r="18" fill={PB} stroke={INK} strokeWidth="3" />
      <path d="M145 127l16 16" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** S-07 Expert fact-check: clipboard, glasses, shield */
export function IllFactCheck({ className }: P) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <ellipse cx="100" cy="146" rx="74" ry="8" fill={SH} />
      <rect x="46" y="26" width="80" height="110" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <rect x="70" y="18" width="32" height="14" rx="3" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="58" y={48 + i * 20} width="10" height="10" rx="2" fill={i < 3 ? B : "#fff"} stroke={INK} strokeWidth="1.5" />
          {i < 3 ? <path d={`M60 ${53 + i * 20}l2.5 2.5 4-5`} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" /> : null}
          <rect x="76" y={51 + i * 20} width={i % 2 ? 30 : 38} height="4" rx="2" fill={LB} />
        </g>
      ))}
      <path d="M150 52l26 10v22c0 18-12 30-26 36-14-6-26-18-26-36V62z" fill={B} />
      <path d="M140 86l8 8 14-16" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(36 120)">
        <circle cx="10" cy="8" r="8" fill="none" stroke={INK} strokeWidth="2.5" />
        <circle cx="34" cy="8" r="8" fill="none" stroke={INK} strokeWidth="2.5" />
        <path d="M18 8h8" stroke={INK} strokeWidth="2.5" />
        <circle cx="34" cy="8" r="3" fill={G} />
      </g>
    </svg>
  );
}

/** S-10 Empty / no results */
export function IllEmpty({ className }: P) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="138" rx="70" ry="7" fill={SH} />
      <path d="M40 54h40l8 10h72v62a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z" fill={LB} />
      <path d="M40 72h120v54a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z" fill={B} />
      <circle cx="132" cy="50" r="20" fill={PB} stroke={INK} strokeWidth="3" />
      <path d="M146 64l16 16" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="124" y="46" width="16" height="4" rx="2" fill={G} />
    </svg>
  );
}

/** S-20 404: blank signpost and map */
export function IllLost({ className }: P) {
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden="true">
      <ellipse cx="110" cy="156" rx="90" ry="8" fill={SH} />
      <rect x="62" y="40" width="6" height="116" rx="2" fill={INK} />
      <path d="M68 46h56l10 10-10 10H68z" fill={B} />
      <path d="M62 78H14L4 88l10 10h48z" fill={LB} />
      <path d="M68 108h44l10 10-10 10H68z" fill={G} />
      <rect x="130" y="70" width="70" height="52" rx="3" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M153 70v52M177 70v52" stroke={SH} strokeWidth="2" />
      <path d="M138 108c10-8 18 4 26-6s16-4 28-14" stroke={B} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="5 5" />
      <circle cx="190" cy="86" r="5" fill={G} stroke={INK} strokeWidth="2" />
    </svg>
  );
}

/** S-08 Newsletter: envelope with report card */
export function IllNewsletter({ className }: P) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="138" rx="72" ry="7" fill={SH} />
      <rect x="58" y="20" width="84" height="70" rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
      <rect x="70" y="56" width="12" height="24" rx="2" fill={LB} />
      <rect x="88" y="46" width="12" height="34" rx="2" fill={B} />
      <rect x="106" y="34" width="12" height="46" rx="2" fill={G} />
      <rect x="70" y="30" width="28" height="5" rx="2.5" fill={INK} />
      <path d="M40 66l60 40 60-40v58a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z" fill={B} />
      <path d="M40 124l46-34M160 124l-46-34" stroke="#0852D0" strokeWidth="2" />
    </svg>
  );
}
