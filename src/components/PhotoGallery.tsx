import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import type { Photo } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';

/** Masonry-style photo grid with an accessible, swipeable lightbox. */
export function PhotoGallery({ photos, label }: { photos: Photo[]; label: string }) {
  const { pick, t } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, close, go]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul aria-label={label} className="columns-2 gap-3 sm:gap-4 md:columns-3">
        {photos.map((p, i) => (
          <m.li
            key={p.src}
            className="mb-3 break-inside-avoid sm:mb-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
          >
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff3c4] via-zari to-marigold p-1.5 text-left shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]"
              aria-label={`${t.image.open}: ${pick(p.caption ?? p.alt)}`}
            >
              <SmartImage
                photo={p}
                className="rounded-xl"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 768px) 33vw, 50vw"
              />
              {p.caption && (
                <span className="absolute inset-x-1.5 bottom-1.5 rounded-b-xl bg-gradient-to-t from-emerald-night/85 to-transparent px-3 pt-8 pb-2.5 text-[0.8rem] font-medium text-warm-white">
                  {pick(p.caption)}
                </span>
              )}
              <Expand className="absolute top-3 right-3 h-7 w-7 rounded-full bg-warm-white/80 p-1.5 text-charcoal opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
            </button>
          </m.li>
        ))}
      </ul>

      <AnimatePresence>
        {current && index !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={pick(current.caption ?? current.alt)}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[rgb(5_32_26/0.95)] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <button ref={closeRef} type="button" onClick={close} aria-label={t.image.close} className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-warm-white/15 text-warm-white hover:bg-warm-white/25" style={{ marginTop: 'env(safe-area-inset-top)' }}>
              <X className="h-6 w-6" />
            </button>
            <m.img
              key={current.src}
              src={current.src}
              alt={pick(current.alt)}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="mt-4 text-center text-sm text-warm-white/90">
              {current.caption ? pick(current.caption) : ''} <span className="ml-2 opacity-70">{index + 1} {t.image.of} {photos.length}</span>
            </p>
            {photos.length > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={t.image.previous} className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-warm-white/15 text-warm-white hover:bg-warm-white/25 sm:left-6">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={t.image.next} className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-warm-white/15 text-warm-white hover:bg-warm-white/25 sm:right-6">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
