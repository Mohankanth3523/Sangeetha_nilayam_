import { useMemo } from 'react';

/** Floating flower petals (marigold & jasmine). Pure CSS, GPU-friendly. */
export function FloatingPetals({ count = 10, className = '' }: { count?: number; className?: string }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        delay: (i * 1.7) % 12,
        duration: 12 + ((i * 3) % 8),
        size: 8 + ((i * 5) % 8),
        kind: i % 3,
      })),
    [count],
  );
  const colors = ['#f5c58d', '#fffdf6', '#f6de91'];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="absolute -bottom-8 block animate-float-up motion-reduce:hidden"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` }}
        >
          <span
            className="block rounded-[60%_0_60%_0] shadow-[0_1px_2px_rgb(156_122_64/0.25)]"
            style={{ width: p.size, height: p.size * 1.3, background: colors[p.kind], transform: `rotate(${i * 40}deg)` }}
          />
        </span>
      ))}
    </div>
  );
}

/** Subtle golden dust particles. */
export function GoldParticles({ count = 14, className = '' }: { count?: number; className?: string }) {
  const dots = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ left: (i * 61) % 100, delay: (i * 1.3) % 14, duration: 14 + (i % 6) * 2, size: 2 + (i % 3) })),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute -bottom-4 block animate-float-up rounded-full bg-yellow-soft motion-reduce:hidden"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
            boxShadow: '0 0 8px 2px rgb(246 222 145 / 0.7)',
          }}
        />
      ))}
    </div>
  );
}
