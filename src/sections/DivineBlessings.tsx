import { m } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { KuthuVilakku, Divider } from '../components/Ornaments';
import { MarigoldToran, JasmineGarland } from '../components/Garland';
import { GoldParticles } from '../components/Atmosphere';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/**
 * Opening section after the door: the family shrine photograph fills the
 * screen like a film still, with the blessing glowing over it.
 */
export function DivineBlessings() {
  const { t, pick } = useLanguage();
  const shrine = invitation.images.shrine;

  return (
    <section id="blessings" aria-labelledby="blessings-title" className="relative scroll-mt-16 overflow-hidden bg-night text-jasmine">
      {/* full-bleed photograph with a slow camera push-in */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={shrine.src}
          srcSet={`${shrine.srcSmall} 640w, ${shrine.src} 1400w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="h-full w-full animate-push-in object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(17_17_16/0.55)_0%,rgb(17_17_16/0.25)_35%,rgb(17_17_16/0.7)_70%,rgb(17_17_16/0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgb(17_17_16/0.6)_100%)]" />
      </div>
      <GoldParticles count={14} />

      <div className="relative flex min-h-[100svh] flex-col items-center justify-end px-5 pt-28 pb-16 text-center sm:px-8">
        <MarigoldToran className="absolute top-14 left-1/2 w-[min(100%,900px)] -translate-x-1/2 drop-shadow-[0_8px_10px_rgb(0_0_0/0.5)]" swags={4} />

        <m.div {...fade(0.1)}>
          <KuthuVilakku className="mx-auto h-28 w-14 drop-shadow-[0_0_30px_rgb(255_200_90/0.9)] sm:h-36 sm:w-18" />
        </m.div>
        <m.p {...fade(0.2)} className="mt-4 text-xs font-semibold tracking-[0.35em] text-turmeric uppercase [:lang(ta)_&]:tracking-normal [:lang(ta)_&]:text-sm">
          {t.divine.eyebrow}
        </m.p>
        <m.h1
          {...fade(0.35)}
          id="blessings-title"
          lang="ta"
          className="mt-3 font-tamil text-[1.9rem] leading-snug font-semibold text-turmeric drop-shadow-[0_0_24px_rgb(247_179_43/0.7)] sm:text-6xl"
        >
          {invitation.divineBlessing.ta}
        </m.h1>
        <m.p {...fade(0.5)} lang="en" className="mt-2 font-display text-lg tracking-[0.2em] text-jasmine uppercase sm:text-2xl">
          {invitation.divineBlessing.en}
        </m.p>
        <m.div {...fade(0.6)}>
          <Divider className="mx-auto mt-5 h-6 w-52" />
        </m.div>
        <m.p {...fade(0.7)} className="mx-auto mt-5 max-w-xl text-base text-jasmine/90 sm:text-lg">
          {t.divine.body}
        </m.p>
        <m.p {...fade(0.85)} className="mx-auto mt-3 max-w-xl font-display text-jasmine/80 italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
          {t.divine.lampNote}
        </m.p>
        <m.p {...fade(1)} className="mt-8 font-display text-2xl tracking-[0.22em] text-jasmine uppercase sm:text-4xl">
          {pick(invitation.houseName)}
        </m.p>
        <a href="#family" className="mt-8 flex h-11 w-11 animate-bounce items-center justify-center rounded-full border border-white/30 text-jasmine motion-reduce:animate-none" aria-label={t.nav.family}>
          <ChevronDown className="h-5 w-5" />
        </a>
      </div>
      <JasmineGarland className="relative h-8 w-full" />
    </section>
  );
}
