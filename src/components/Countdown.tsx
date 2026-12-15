import { m, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from './SectionHeading';
import { GoldParticles } from './Atmosphere';
import { PhotoBackdrop } from './Luxury';

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-[4.5rem] w-[3.9rem] items-center min-[380px]:h-20 min-[380px]:w-[4.4rem] justify-center overflow-hidden rounded-2xl bg-[linear-gradient(180deg,rgb(5_32_26/0.75),rgb(5_32_26/0.55))] shadow-[0_0_30px_rgb(247_179_43/0.18)] ring-1 ring-marigold/50 backdrop-blur sm:h-28 sm:w-28">
        <span className="absolute inset-x-0 top-1/2 h-px bg-black/40" aria-hidden="true" />
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={text}
            className="font-display text-3xl font-semibold text-turmeric tabular-nums drop-shadow-[0_0_12px_rgb(247_179_43/0.6)] sm:text-5xl"
            initial={{ y: -18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 18, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {text}
          </m.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-xs font-medium tracking-wider text-jasmine/75 uppercase [:lang(ta)_&]:normal-case [:lang(ta)_&]:tracking-normal sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const { t, pick } = useLanguage();
  const c = useCountdown(invitation.countdown);
  const showTimer = c.phase === 'upcoming' || c.phase === 'begun';
  const units = [
    { v: c.days, l: t.countdown.days },
    { v: c.hours, l: t.countdown.hours },
    { v: c.minutes, l: t.countdown.minutes },
    { v: c.seconds, l: t.countdown.seconds },
  ];

  return (
    <section aria-labelledby="countdown-title" className="section-pad relative isolate overflow-hidden bg-night text-jasmine">
      <PhotoBackdrop photo={invitation.decor.lampRows} veil="bg-[radial-gradient(ellipse_at_50%_45%,rgb(17_17_16/0.55)_0%,rgb(17_17_16/0.85)_75%)]" />
      <GoldParticles count={16} />
      <div className="container-narrow relative text-center">
        <SectionHeading id="countdown-title" eyebrow={t.countdown.eyebrow} title={t.countdown.heading} tone="night" />

        {showTimer && (
          <>
            <p className="mb-6 font-display text-lg text-marigold italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
              {pick(invitation.countdown.targetLabel)}
            </p>
            <div className="flex items-start justify-center gap-1.5 min-[380px]:gap-2.5 sm:gap-5" role="timer" aria-live="off" aria-atomic="true">
              {units.map((u, i) => (
                <div key={u.l} className="flex items-start gap-1.5 min-[380px]:gap-2.5 sm:gap-5">
                  <Unit value={u.v} label={u.l} />
                  {i < units.length - 1 && <span className="mt-6 hidden font-display text-2xl text-gold min-[380px]:block sm:mt-9 sm:text-3xl" aria-hidden="true">:</span>}
                </div>
              ))}
            </div>
            {/* screen-reader friendly summary, updated once a minute */}
            <p className="sr-only" aria-live="polite">
              {c.days} {t.countdown.days}, {c.hours} {t.countdown.hours}, {c.minutes} {t.countdown.minutes}
            </p>
          </>
        )}

        {c.phase !== 'upcoming' && (
          <m.p
            className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-3 rounded-2xl border border-marigold/40 bg-white/10 px-5 py-4 text-left text-jasmine backdrop-blur md:text-lg"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-turmeric" aria-hidden="true" />
            {c.phase === 'begun' ? t.countdown.begun : c.phase === 'today' ? t.countdown.today : t.countdown.completed}
          </m.p>
        )}
        <p className="mt-6 text-xs text-jasmine/60">{t.countdown.istNote}</p>
      </div>
    </section>
  );
}
