import { useId, type ReactNode } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

/**
 * A woven silk-saree border (zari): gold temple motifs on emerald,
 * edged in saffron. Used to separate sections like the border of a
 * Kanjeevaram saree.
 */
export function ZariBand({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`relative h-9 w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset="0.5" stopColor="#e9b949" />
            <stop offset="1" stopColor="#b8892e" />
          </linearGradient>
          <pattern id={`${id}-p`} width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="#073024" />
            {/* temple tower (gopuram) motif */}
            <path d="M18 9 L25 24 H11 Z" fill={`url(#${id}-g)`} />
            <path d="M18 13 L21.5 21 H14.5 Z" fill="#073024" />
            <circle cx="18" cy="6.5" r="1.6" fill="#ffd23f" />
            {/* small diamonds between towers */}
            <path d="M0 18 L3 15 L6 18 L3 21 Z M30 18 L33 15 L36 18 L33 21 Z" fill={`url(#${id}-g)`} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id}-p)`} />
      </svg>
      {/* saffron edges with gold piping */}
      <span className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-saffron via-marigold to-saffron" />
      <span className="absolute inset-x-0 top-[5px] h-px bg-zari" />
      <span className="absolute inset-x-0 bottom-[5px] h-px bg-zari" />
      <span className="absolute inset-x-0 bottom-0 h-[5px] bg-gradient-to-r from-saffron via-marigold to-saffron" />
    </div>
  );
}

interface Decor {
  src: string;
  srcSmall?: string;
}

/**
 * A full-bleed decorative photograph with a slow parallax drift and a
 * colour veil on top. Purely decorative, so it carries an empty alt.
 */
export function PhotoBackdrop({
  photo,
  veil = 'bg-[linear-gradient(180deg,rgb(5_32_26/0.82)_0%,rgb(5_32_26/0.55)_45%,rgb(5_32_26/0.9)_100%)]',
  position = 'center',
  priority = false,
  children,
}: {
  photo: Decor;
  veil?: string;
  position?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <m.img
        src={photo.src}
        srcSet={photo.srcSmall ? `${photo.srcSmall} 760w, ${photo.src} 1600w` : undefined}
        sizes="100vw"
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ y, objectPosition: position }}
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
      />
      <div className={`absolute inset-0 ${veil}`} />
      {children}
    </div>
  );
}

/** A slowly turning golden mandala, drawn behind portraits. */
export function Mandala({ className = '' }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const dots = Array.from({ length: 32 }, (_, i) => i * 11.25);
  return (
    <svg viewBox="-100 -100 200 200" className={`animate-[rays_90s_linear_infinite] motion-reduce:animate-none ${className}`} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        <circle r="96" />
        <circle r="90" strokeDasharray="1 3" />
        <circle r="62" />
        <circle r="34" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 -34 C 14 -48, 14 -70, 0 -88 C -14 -70, -14 -48, 0 -34 Z" />
            <path d="M0 -40 C 7 -52, 7 -66, 0 -78 C -7 -66, -7 -52, 0 -40 Z" opacity="0.6" />
          </g>
        ))}
        {petals.map((a) => (
          <path key={'s' + a} transform={`rotate(${a + 11.25})`} d="M0 -62 L 6 -74 L 0 -86 L -6 -74 Z" opacity="0.7" />
        ))}
      </g>
      <g fill="currentColor">
        {dots.map((a) => (
          <circle key={a} transform={`rotate(${a}) translate(0 -93)`} r="1.3" />
        ))}
      </g>
    </svg>
  );
}
