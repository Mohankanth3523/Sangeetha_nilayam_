import { useMemo } from 'react';
import { m } from 'framer-motion';

const SMOOTH = [0.22, 1, 0.36, 1] as const;

/** A polished golden Vel, with vibhuti stripes and a kumkum dot on the blade. */
function Vel({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 520" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="vel-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6418" />
          <stop offset="0.22" stopColor="#e6b84a" />
          <stop offset="0.45" stopColor="#fff4c8" />
          <stop offset="0.62" stopColor="#f2c75a" />
          <stop offset="1" stopColor="#7a5512" />
        </linearGradient>
        <linearGradient id="vel-blade" x1="0" x2="1" y1="0" y2="0.3">
          <stop offset="0" stopColor="#9b7020" />
          <stop offset="0.35" stopColor="#ffe9a0" />
          <stop offset="0.5" stopColor="#fffbe8" />
          <stop offset="0.65" stopColor="#f5cf68" />
          <stop offset="1" stopColor="#865d14" />
        </linearGradient>
        <radialGradient id="vel-gem" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#fff3d0" />
          <stop offset="0.5" stopColor="#f7931e" />
          <stop offset="1" stopColor="#b85c00" />
        </radialGradient>
      </defs>

      {/* blade */}
      <path d="M60 6 C 92 70, 104 120, 96 150 C 90 172, 74 184, 60 190 C 46 184, 30 172, 24 150 C 16 120, 28 70, 60 6 Z" fill="url(#vel-blade)" stroke="#7a5512" strokeWidth="1.5" />
      <path d="M60 24 C 82 76, 90 118, 84 144 C 80 160, 70 170, 60 175 C 50 170, 40 160, 36 144 C 30 118, 38 76, 60 24 Z" fill="none" stroke="#fff6d6" strokeWidth="1.2" opacity="0.7" />
      <path d="M60 18 L60 182" stroke="#a87a22" strokeWidth="1" opacity="0.6" />
      {/* vibhuti stripes and kumkum */}
      <g stroke="#fffdf4" strokeWidth="5" strokeLinecap="round" opacity="0.95">
        <path d="M40 112 Q60 106 80 112" />
        <path d="M38 124 Q60 118 82 124" />
        <path d="M40 136 Q60 130 80 136" />
      </g>
      <circle cx="60" cy="124" r="5.5" fill="url(#vel-gem)" />

      {/* collar */}
      <ellipse cx="60" cy="196" rx="20" ry="7" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="1" />
      <circle cx="60" cy="214" r="13" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="1" />
      <circle cx="56" cy="210" r="4" fill="#fffbe6" opacity="0.7" />
      <ellipse cx="60" cy="232" rx="15" ry="5.5" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="1" />

      {/* shaft with bands */}
      <rect x="54" y="236" width="12" height="270" rx="6" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="1" />
      {[290, 360, 430].map((y) => (
        <g key={y}>
          <rect x="50" y={y} width="20" height="8" rx="4" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="0.8" />
        </g>
      ))}
      <ellipse cx="60" cy="508" rx="12" ry="6" fill="url(#vel-gold)" stroke="#7a5512" strokeWidth="1" />
    </svg>
  );
}

/**
 * Opening prelude: a golden Vel rises out of the dark in a burst of light,
 * then flashes white-gold and gives way to the gate scene.
 */
export function VelPrelude({ onSkip }: { onSkip: () => void }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const d = 120 + ((i * 41) % 140);
        return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 2 + (i % 3), delay: 1.5 + (i % 5) * 0.06 };
      }),
    [],
  );

  return (
    <m.div
      className="absolute inset-0 z-[45] flex cursor-pointer items-center justify-center overflow-hidden bg-black"
      onClick={onSkip}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9 } }}
    >
      {/* warm glow rising from the dark */}
      <m.div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgb(247 160 40 / 0.55), rgb(120 50 0 / 0.25) 45%, transparent 75%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.85] }}
        transition={{ duration: 2.4, times: [0, 0.6, 1] }}
      />

      {/* rotating rays of light */}
      <m.div
        className="absolute top-1/2 left-1/2 h-[170vmax] w-[170vmax] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'repeating-conic-gradient(from 0deg, rgb(255 214 120 / 0.22) 0deg 4deg, transparent 4deg 14deg)',
          maskImage: 'radial-gradient(circle, black 0%, transparent 55%)',
          WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 55%)',
        }}
        initial={{ opacity: 0, rotate: -20, scale: 0.6 }}
        animate={{ opacity: 1, rotate: 25, scale: 1 }}
        transition={{ duration: 3.6, ease: 'easeOut', opacity: { duration: 1.4, delay: 0.9 } }}
      />

      {/* halo ring behind the blade */}
      <m.span
        className="absolute top-[30%] left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffe6a8]/60 sm:h-72 sm:w-72"
        style={{ boxShadow: '0 0 60px 10px rgb(255 190 80 / 0.35), inset 0 0 40px rgb(255 190 80 / 0.35)' }}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 1, 0.7], scale: [0.4, 1.05, 1] }}
        transition={{ duration: 1.6, delay: 1.2, ease: SMOOTH }}
      />

      {/* the Vel */}
      <m.div
        className="relative h-[72vh] max-h-[640px]"
        style={{ filter: 'drop-shadow(0 0 22px rgb(255 190 70 / 0.75)) drop-shadow(0 0 60px rgb(247 147 30 / 0.45))' }}
        initial={{ y: '45vh', opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.3, ease: SMOOTH }}
      >
        <Vel className="h-full w-auto" />
        {/* a gleam running up the blade */}
        <m.span
          className="absolute left-1/2 h-24 w-24 -translate-x-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgb(255 255 255 / 0.95), rgb(255 230 160 / 0.4) 35%, transparent 65%)' }}
          initial={{ top: '45%', opacity: 0 }}
          animate={{ top: ['45%', '0%'], opacity: [0, 1, 0] }}
          transition={{ duration: 1.1, delay: 2.0, ease: 'easeInOut' }}
        />
      </m.div>

      {/* sparks bursting from the blade tip */}
      <div className="pointer-events-none absolute top-[22%] left-1/2">
        {sparks.map((p, i) => (
          <m.span
            key={i}
            className="absolute block rounded-full bg-[#ffe6a8]"
            style={{ width: p.s, height: p.s, boxShadow: '0 0 8px 2px rgb(255 200 90 / 0.9)' }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x: p.x, y: p.y, opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, delay: p.delay, ease: 'easeOut' }}
          />
        ))}
      </div>

      {/* final flash into the gate scene */}
      <m.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#fffdf4,#ffd77a_45%,#f29a2e_80%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.9] }}
        transition={{ duration: 3.6, times: [0, 0.82, 1] }}
      />
    </m.div>
  );
}
