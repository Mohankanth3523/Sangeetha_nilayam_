import { m } from 'framer-motion';
import { Navigation, Pause, Play, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMusic } from '../context/MusicContext';
import { invitation } from '../config/invitation';
import { WhatsAppShare } from '../components/WhatsAppShare';
import { SmartImage } from '../components/SmartImage';
import { FloatingPetals, GoldParticles } from '../components/Atmosphere';
import { Divider, KuthuVilakku } from '../components/Ornaments';
import { PhotoBackdrop } from '../components/Luxury';

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function FinalWelcome() {
  const { t, pick } = useLanguage();
  const music = useMusic();
  const { familyPhoto } = invitation.images;

  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden bg-night px-5 py-24 text-jasmine sm:px-8 md:py-32">
      {/* a sea of temple lamps */}
      <PhotoBackdrop photo={invitation.decor.lampsNight} veil="bg-[linear-gradient(180deg,rgb(17_17_16/0.8)_0%,rgb(17_17_16/0.5)_40%,rgb(17_17_16/0.9)_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgb(247_179_43/0.25),transparent_60%)]" />
      </PhotoBackdrop>
      <FloatingPetals count={12} />
      <GoldParticles count={10} />

      <div className="container-narrow relative text-center">
        <m.div {...reveal(0)} className="mx-auto mb-8 max-w-md">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-turmeric via-marigold to-saffron p-1.5 shadow-[0_0_60px_rgb(247_179_43/0.35)]">
            <SmartImage photo={familyPhoto} className="rounded-[1.1rem]" sizes="(min-width: 640px) 448px, 90vw" />
          </div>
        </m.div>

        <m.p {...reveal(0.1)} className="font-display text-2xl leading-snug text-jasmine sm:text-3xl [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-xl [:lang(ta)_&]:sm:text-2xl">
          {t.final.line1}
        </m.p>
        <m.p {...reveal(0.25)} className="mt-4 text-lg text-jasmine/80">
          {t.final.line2}
        </m.p>

        <m.div {...reveal(0.4)} className="mt-10 flex items-end justify-center gap-5">
          <KuthuVilakku className="h-24 w-12" />
          <div>
            <p lang="ta" className="font-tamil text-lg font-semibold text-turmeric drop-shadow-[0_0_12px_rgb(247_179_43/0.6)]">{invitation.divineBlessing.ta}</p>
            <h2 id="final-title" className="mt-2 font-display text-3xl font-semibold tracking-[0.12em] uppercase sm:text-5xl">
              <span className="bg-[linear-gradient(100deg,#ffe08a,#f7b32b,#fff3c4,#f7b32b,#ffe08a)] bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer">{invitation.houseName.en}</span>
            </h2>
            <p lang="ta" className="mt-1 font-tamil text-xl text-jasmine">{invitation.houseName.ta}</p>
          </div>
          <KuthuVilakku className="h-24 w-12" />
        </m.div>

        <Divider className="mx-auto mt-8 h-6 w-48" />
        <m.p {...reveal(0.5)} className="mt-6 font-display text-xl text-jasmine italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
          {t.final.withLove}
          <br />
          <span className="font-semibold not-italic">{t.final.ourFamily}</span>
        </m.p>

        <m.div {...reveal(0.6)} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <WhatsAppShare />
          <a href={invitation.location.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn border border-marigold/60 bg-white/10 text-jasmine backdrop-blur hover:bg-white/20">
            <Navigation className="h-5 w-5" aria-hidden="true" />
            {t.location.directions}
          </a>
          <button
            type="button"
            onClick={music.toggle}
            disabled={music.status === 'error'}
            aria-pressed={music.isPlaying}
            className="btn border border-marigold/60 bg-white/10 text-jasmine backdrop-blur hover:bg-white/20"
          >
            {music.status === 'loading' ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : music.isPlaying ? (
              <Pause className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5" aria-hidden="true" />
            )}
            {music.status === 'error' ? t.music.unavailable : music.isPlaying ? t.music.pause : t.music.play}
          </button>
        </m.div>
        <p className="sr-only">{pick(invitation.houseName)}</p>
      </div>
    </section>
  );
}
