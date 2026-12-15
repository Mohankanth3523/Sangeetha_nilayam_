/**
 * Hand-drawn SVG ornaments: kuthu vilakku (brass lamp), kolam, marigold
 * toran, jasmine strings and dividers. Pure SVG keeps them crisp on every
 * screen and costs only a few kilobytes.
 */
import { useId, type CSSProperties } from 'react';

type SvgProps = { className?: string; style?: CSSProperties };

/* ---------- Brass kuthu vilakku with flickering flames ---------- */
export function KuthuVilakku({ className = '', lit = true }: SvgProps & { lit?: boolean }) {
  const id = useId().replace(/:/g, '');
  const flame = (x: number, y: number, s = 1, delay = 0) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-10" rx="16" ry="20" fill={`url(#${id}-halo)`} opacity="0.9" />
      <path
        d="M0 -26 C 6 -16, 8 -8, 5 -2 C 3 2, -3 2, -5 -2 C -8 -8, -6 -16, 0 -26 Z"
        fill={`url(#${id}-flame)`}
        className="origin-bottom animate-flicker"
        style={{ transformBox: 'fill-box', animationDelay: `${delay}s` }}
      />
    </g>
  );
  return (
    <svg viewBox="0 0 120 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#b8904f" />
          <stop offset="0.35" stopColor="#f3d99a" />
          <stop offset="0.55" stopColor="#d6ae72" />
          <stop offset="1" stopColor="#a8823f" />
        </linearGradient>
        <radialGradient id={`${id}-flame`} cx="0.5" cy="0.8" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#fff1b8" />
          <stop offset="0.7" stopColor="#f6de91" />
          <stop offset="1" stopColor="#f5b04a" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#fff4c7" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6de91" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* finial */}
      <path d="M60 22 c-6 8 -6 16 0 22 c6 -6 6 -14 0 -22 z" fill={`url(#${id}-brass)`} />
      <rect x="56" y="44" width="8" height="12" rx="2" fill={`url(#${id}-brass)`} />
      {/* bowl */}
      <path d="M14 70 Q60 64 106 70 Q100 92 60 96 Q20 92 14 70 Z" fill={`url(#${id}-brass)`} />
      <path d="M14 70 Q60 76 106 70" stroke="#fff3c9" strokeWidth="1.5" fill="none" opacity="0.7" />
      <rect x="56" y="56" width="8" height="14" fill={`url(#${id}-brass)`} />
      {/* stem with turned rings */}
      <rect x="54" y="96" width="12" height="104" rx="4" fill={`url(#${id}-brass)`} />
      {[110, 140, 172].map((y) => (
        <ellipse key={y} cx="60" cy={y} rx="12" ry="5" fill={`url(#${id}-brass)`} />
      ))}
      {/* base */}
      <path d="M30 228 Q60 196 90 228 Z" fill={`url(#${id}-brass)`} />
      <ellipse cx="60" cy="232" rx="44" ry="10" fill={`url(#${id}-brass)`} />
      <ellipse cx="60" cy="230" rx="40" ry="5" fill="#f3d99a" opacity="0.5" />
      {lit && (
        <>
          {flame(18, 72, 0.8, 0.3)}
          {flame(60, 66, 1, 0)}
          {flame(102, 72, 0.8, 0.6)}
        </>
      )}
    </svg>
  );
}

/* ---------- Kolam (traditional dot-and-loop floor design) ---------- */
export function Kolam({ className = '', style }: SvgProps) {
  const dots: [number, number][] = [];
  for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (Math.abs(r) + Math.abs(c) <= 3) dots.push([100 + c * 22, 100 + r * 22]);
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        {[0, 45, 90, 135].map((a) => (
          <ellipse key={a} cx="100" cy="100" rx="78" ry="30" transform={`rotate(${a} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="38" />
        <circle cx="100" cy="100" r="88" strokeDasharray="2 6" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d="M100 62 q10 -20 0 -40 q-10 20 0 40" transform={`rotate(${a} 100 100)`} />
        ))}
      </g>
      <g fill="currentColor">
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
        ))}
      </g>
    </svg>
  );
}

/* ---------- Marigold & mango-leaf toran ---------- */
export function Toran({ className = '' }: SvgProps) {
  const id = useId().replace(/:/g, '');
  const count = 13;
  return (
    <svg viewBox="0 0 600 120" className={className} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-mo`}>
          <stop offset="0" stopColor="#ffd77a" />
          <stop offset="1" stopColor="#f2a64a" />
        </radialGradient>
        <radialGradient id={`${id}-my`}>
          <stop offset="0" stopColor="#fff0a8" />
          <stop offset="1" stopColor="#f3c94f" />
        </radialGradient>
      </defs>
      {/* garland swags */}
      {Array.from({ length: 4 }).map((_, s) => {
        const x0 = s * 150;
        return Array.from({ length: 9 }).map((__, i) => {
          const t = i / 8;
          const x = x0 + t * 150;
          const y = 14 + Math.sin(t * Math.PI) * 30;
          return <circle key={`${s}-${i}`} cx={x} cy={y} r="8" fill={`url(#${id}-${(i + s) % 2 ? 'mo' : 'my'})`} />;
        });
      })}
      {/* mango leaves and hanging marigold strands */}
      {Array.from({ length: count }).map((_, i) => {
        const x = 24 + i * ((600 - 48) / (count - 1));
        return (
          <g key={i}>
            <path d={`M${x} 10 q 10 30 0 60 q -10 -30 0 -60 z`} fill="#a9b86f" opacity="0.9" />
            <path d={`M${x} 14 L${x} 66`} stroke="#8d9c58" strokeWidth="1" />
            {i % 3 === 1 && (
              <g>
                {[78, 92, 106].map((y, j) => (
                  <circle key={y} cx={x} cy={y} r={j === 2 ? 5 : 6} fill={`url(#${id}-${j % 2 ? 'my' : 'mo'})`} />
                ))}
              </g>
            )}
          </g>
        );
      })}
      <rect x="0" y="0" width="600" height="8" rx="3" fill="#d6ae72" />
    </svg>
  );
}

/* ---------- Jasmine string (malli) ---------- */
export function JasmineString({ className = '', vertical = false }: SvgProps & { vertical?: boolean }) {
  const n = 12;
  return (
    <svg viewBox={vertical ? '0 0 20 240' : '0 0 240 20'} className={className} aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => {
        const p = 10 + i * 20;
        const [cx, cy] = vertical ? [10, p] : [p, 10];
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${i * 37})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-4" rx="2.4" ry="4.2" fill="#fffdf6" stroke="#ecdcb8" strokeWidth="0.5" transform={`rotate(${a})`} />
            ))}
            <circle r="1.6" fill="#f6de91" />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Ornamental divider ---------- */
export function Divider({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 320 32" className={className} aria-hidden="true">
      <g fill="none" stroke="#d6ae72" strokeWidth="1.2" strokeLinecap="round">
        <path d="M10 16 H120" />
        <path d="M200 16 H310" />
        <path d="M120 16 q 20 -14 40 0 q 20 14 40 0" />
        <path d="M120 16 q 20 14 40 0 q 20 -14 40 0" />
      </g>
      <circle cx="160" cy="16" r="4.5" fill="#d6ae72" />
      <circle cx="160" cy="16" r="9" fill="none" stroke="#d6ae72" strokeWidth="0.8" />
      <circle cx="10" cy="16" r="2" fill="#d6ae72" />
      <circle cx="310" cy="16" r="2" fill="#d6ae72" />
    </svg>
  );
}

/* ---------- Lotus motif (used on cards) ---------- */
export function Lotus({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M32 6 C 40 16, 40 26, 32 34 C 24 26, 24 16, 32 6 Z" />
        <path d="M32 34 C 22 32, 14 24, 12 14 C 22 16, 28 24, 32 34 Z" />
        <path d="M32 34 C 42 32, 50 24, 52 14 C 42 16, 36 24, 32 34 Z" />
        <path d="M32 34 C 20 36, 8 32, 2 24 C 14 22, 24 28, 32 34 Z" />
        <path d="M32 34 C 44 36, 56 32, 62 24 C 50 22, 40 28, 32 34 Z" />
      </g>
    </svg>
  );
}

/* ---------- Corner flourish for frames ---------- */
export function Corner({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <g fill="none" stroke="#d6ae72" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 56 V12 a8 8 0 0 1 8 -8 H56" />
        <path d="M12 56 V20 a8 8 0 0 1 8 -8 H56" opacity="0.6" />
        <path d="M20 20 q 10 0 12 -10 q 2 10 12 12" />
      </g>
      <circle cx="20" cy="20" r="3" fill="#d6ae72" />
    </svg>
  );
}

/* ---------- Homam (sacred fire) illustration ---------- */
export function HomamVisual({ className = '' }: SvgProps) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff1b8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f6de91" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fire`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f2a64a" />
          <stop offset="0.5" stopColor="#f6c86a" />
          <stop offset="1" stopColor="#fff4c4" />
        </linearGradient>
        <linearGradient id={`${id}-kund`} x1="0" x2="1">
          <stop offset="0" stopColor="#c9a165" />
          <stop offset="0.5" stopColor="#f0d7a0" />
          <stop offset="1" stopColor="#c9a165" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="96" rx="90" ry="62" fill={`url(#${id}-glow)`} />
      {[
        { d: 'M100 30 C 120 60, 122 80, 112 104 C 104 112, 96 112, 88 104 C 78 80, 82 60, 100 30 Z', delay: 0 },
        { d: 'M76 58 C 88 76, 90 92, 84 106 C 78 110, 72 108, 68 102 C 62 88, 66 74, 76 58 Z', delay: 0.4 },
        { d: 'M124 58 C 134 74, 138 88, 132 102 C 128 108, 122 110, 116 106 C 110 92, 112 76, 124 58 Z', delay: 0.8 },
      ].map((f, i) => (
        <path key={i} d={f.d} fill={`url(#${id}-fire)`} className="animate-flicker" style={{ transformBox: 'fill-box', transformOrigin: 'bottom', animationDelay: `${f.delay}s` }} />
      ))}
      {/* square kund in steps */}
      <path d="M40 106 H160 L152 120 H48 Z" fill={`url(#${id}-kund)`} />
      <path d="M48 120 H152 L144 134 H56 Z" fill={`url(#${id}-kund)`} opacity="0.9" />
      <path d="M56 134 H144 L138 146 H62 Z" fill={`url(#${id}-kund)`} opacity="0.8" />
      <g fill="#fffdf6">
        {[52, 76, 100, 124, 148].map((x) => (
          <circle key={x} cx={x} cy="113" r="2" />
        ))}
      </g>
    </svg>
  );
}

/* ---------- Pooja kalasam illustration ---------- */
export function PoojaVisual({ className = '' }: SvgProps) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6de91" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#b8904f" />
          <stop offset="0.4" stopColor="#f3d99a" />
          <stop offset="1" stopColor="#b8904f" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="84" rx="92" ry="66" fill={`url(#${id}-glow)`} />
      {/* mango leaves */}
      {[-50, -25, 0, 25, 50].map((a) => (
        <path key={a} d="M100 58 q 8 -22 0 -44 q -8 22 0 44 z" fill="#a9b86f" transform={`rotate(${a} 100 58)`} />
      ))}
      {/* coconut */}
      <ellipse cx="100" cy="50" rx="17" ry="20" fill="#f0d9a8" />
      <path d="M86 44 q 14 -10 28 0" stroke="#d6ae72" strokeWidth="2" fill="none" />
      {/* kalasam pot */}
      <path d="M78 66 H122 Q118 74 128 86 Q146 104 128 126 Q116 140 100 140 Q84 140 72 126 Q54 104 72 86 Q82 74 78 66 Z" fill={`url(#${id}-brass)`} />
      <path d="M70 100 Q100 110 130 100" stroke="#fff3c9" strokeWidth="2" fill="none" opacity="0.8" />
      <path d="M66 112 Q100 122 134 112" stroke="#f5c58d" strokeWidth="3" fill="none" />
      <ellipse cx="100" cy="146" rx="46" ry="6" fill="#d6ae72" opacity="0.6" />
    </svg>
  );
}
