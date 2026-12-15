import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Photo } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';

/** Cross-fading villa slideshow with a slow “camera push-in” on every photo. */
export function HouseShowcase({ photos }: { photos: Photo[] }) {
  const { pick, t } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (paused || reduce || photos.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), 6000);
    return () => window.clearInterval(id);
  }, [paused, reduce, photos.length]);

  const go = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length);
  const photo = photos[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream shadow-soft ring-1 ring-gold/40 sm:aspect-[4/3] lg:aspect-[16/10]">
        <AnimatePresence initial={false}>
          <m.div
            key={photo.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
          >
            {failed[photo.src] ? (
              <div className="flex h-full items-center justify-center border border-dashed border-gold p-6 text-center text-charcoal-soft">
                {t.image.unavailable} — <code className="ml-1 text-xs">{photo.src.split('/').pop()}</code>
              </div>
            ) : (
              <>
                {/* soft blurred fill behind portrait photos on wide screens */}
                <img src={photo.srcSmall ?? photo.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                <img
                  src={photo.src}
                  srcSet={photo.srcSmall ? `${photo.srcSmall} 640w, ${photo.src} 1400w` : undefined}
                  sizes="(min-width: 1024px) 70vw, 100vw"
                  alt={pick(photo.alt)}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailed((f) => ({ ...f, [photo.src]: true }))}
                  className="relative h-full w-full animate-slow-zoom object-contain sm:object-contain"
                />
              </>
            )}
          </m.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgb(81_72_61/0.55)] to-transparent" />
        {photo.caption && (
          <p className="absolute bottom-5 left-5 max-w-[calc(100%-8.5rem)] font-display text-base leading-snug text-warm-white italic drop-shadow sm:left-6 sm:text-lg [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
            {pick(photo.caption)}
          </p>
        )}
        {photos.length > 1 && (
          <div className="absolute right-4 bottom-4 flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label={t.image.previous} className="glass flex h-11 w-11 items-center justify-center rounded-full text-charcoal">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.image.next} className="glass flex h-11 w-11 items-center justify-center rounded-full text-charcoal">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-4 flex justify-center gap-3" role="tablist" aria-label={t.house.galleryHeading}>
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={pick(p.caption ?? p.alt)}
              onClick={() => setIndex(i)}
              className={`h-16 w-16 overflow-hidden rounded-xl ring-2 transition sm:h-20 sm:w-20 ${i === index ? 'ring-gold' : 'opacity-60 ring-transparent hover:opacity-100'}`}
            >
              <img src={p.srcSmall ?? p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
