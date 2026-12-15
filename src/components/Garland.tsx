import { useId, useMemo } from 'react';

/**
 * Lifelike marigold (saamanthi) & jasmine garlands, drawn as layered SVG
 * petals with lighting, so they read as real flowers rather than flat dots.
 */

const ORANGE = ['#f7931e', '#f59e1b', '#f4a52a', '#f8ae33'];
const YELLOW = ['#ffc928', '#ffd23f', '#fcc419', '#ffdb5c'];

// deterministic pseudo-random so server/client and every render match
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function MarigoldFlower({ x, y, r, yellow = false, seed = 1, idp }: { x: number; y: number; r: number; yellow?: boolean; seed?: number; idp: string }) {
  const rand = rng(seed);
  const pal = yellow ? YELLOW : ORANGE;
  const rings = [
    { n: 14, rr: r * 0.78, w: r * 0.34, h: r * 0.5 },
    { n: 11, rr: r * 0.52, w: r * 0.32, h: r * 0.44 },
    { n: 8, rr: r * 0.28, w: r * 0.28, h: r * 0.36 },
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.02} fill={`url(#${idp}-shade)`} opacity="0.55" transform={`translate(${r * 0.12} ${r * 0.18})`} />
      {rings.map((ring, ri) =>
        Array.from({ length: ring.n }).map((_, i) => {
          const a = (i / ring.n) * 360 + rand() * 18 + ri * 9;
          const c = pal[Math.floor(rand() * pal.length)];
          return (
            <ellipse
              key={`${ri}-${i}`}
              cx="0"
              cy={-ring.rr * (0.9 + rand() * 0.15)}
              rx={ring.w * (0.85 + rand() * 0.3)}
              ry={ring.h * (0.85 + rand() * 0.25)}
              fill={c}
              stroke={yellow ? '#e9a90f' : '#d97f12'}
              strokeWidth={r * 0.03}
              transform={`rotate(${a})`}
            />
          );
        }),
      )}
      <circle r={r * 0.22} fill={yellow ? '#eaa80c' : '#d9780f'} />
      <circle r={r * 1.0} fill={`url(#${idp}-light)`} />
    </g>
  );
}

function Defs({ idp }: { idp: string }) {
  return (
    <defs>
      <radialGradient id={`${idp}-light`} cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#fffbe6" stopOpacity="0.55" />
        <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#7a4a00" stopOpacity="0.28" />
      </radialGradient>
      <radialGradient id={`${idp}-shade`}>
        <stop offset="0" stopColor="#3a2a00" stopOpacity="0.5" />
        <stop offset="1" stopColor="#3a2a00" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idp}-leaf`} x1="0" x2="1">
        <stop offset="0" stopColor="#4f7a3a" />
        <stop offset="0.5" stopColor="#7fae57" />
        <stop offset="1" stopColor="#4f7a3a" />
      </linearGradient>
      <radialGradient id={`${idp}-jas`} cx="0.4" cy="0.35">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#f1ead2" />
      </radialGradient>
    </defs>
  );
}

function MangoLeaf({ x, y, len, angle, idp }: { x: number; y: number; len: number; angle: number; idp: string }) {
  const w = len * 0.26;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0 C ${w} ${len * 0.25}, ${w * 0.9} ${len * 0.75}, 0 ${len} C ${-w * 0.9} ${len * 0.75}, ${-w} ${len * 0.25}, 0 0 Z`} fill={`url(#${idp}-leaf)`} />
      <path d={`M0 2 L0 ${len - 3}`} stroke="#d9e8b8" strokeWidth={len * 0.02} opacity="0.7" />
    </g>
  );
}

/**
 * A door toran: swags of alternating orange & yellow marigolds with mango
 * leaves and hanging strands. Scales to any width (viewBox 600×150).
 */
export function MarigoldToran({ className = '', swags = 3 }: { className?: string; swags?: number }) {
  const idp = useId().replace(/:/g, '');
  const flowers = useMemo(() => {
    const list: { x: number; y: number; r: number; yellow: boolean; seed: number }[] = [];
    const sw = 600 / swags;
    for (let s = 0; s < swags; s++) {
      const n = 12;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        list.push({ x: s * sw + t * sw, y: 16 + Math.sin(t * Math.PI) * 34, r: 11, yellow: (i + s) % 2 === 1, seed: s * 100 + i + 7 });
      }
    }
    return list;
  }, [swags]);
  const strands = useMemo(() => Array.from({ length: swags + 1 }, (_, i) => (i * 600) / swags), [swags]);
  return (
    <svg viewBox="-12 -10 624 170" className={className} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <Defs idp={idp} />
      {Array.from({ length: 15 }).map((_, i) => (
        <MangoLeaf key={i} idp={idp} x={i * 43} y={2} len={52} angle={(i % 2 ? -1 : 1) * 6} />
      ))}
      {flowers.map((f, i) => (
        <MarigoldFlower key={i} idp={idp} {...f} />
      ))}
      {strands.map((x, i) =>
        [44, 66, 88, 110, 132].map((y, j) => <MarigoldFlower key={`${i}-${j}`} idp={idp} x={x} y={y} r={j === 4 ? 9 : 10} yellow={(i + j) % 2 === 0} seed={i * 31 + j} />),
      )}
    </svg>
  );
}

/** A horizontal string of jasmine buds with an orange marigold every few buds. */
export function JasmineGarland({ className = '' }: { className?: string }) {
  const idp = useId().replace(/:/g, '');
  const items = Array.from({ length: 26 }, (_, i) => i);
  return (
    <svg viewBox="0 0 520 40" className={className} aria-hidden="true" preserveAspectRatio="none">
      <Defs idp={idp} />
      {items.map((i) => {
        const x = 10 + i * 20;
        const y = 18 + Math.sin(i * 0.9) * 3;
        if (i % 6 === 3) return <MarigoldFlower key={i} idp={idp} x={x} y={y} r={10} seed={i} />;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-4.5" rx="3" ry="5.2" fill={`url(#${idp}-jas)`} stroke="#e6dcbc" strokeWidth="0.4" transform={`rotate(${a})`} />
            ))}
            <circle r="1.8" fill="#f4e7a8" />
          </g>
        );
      })}
    </svg>
  );
}
