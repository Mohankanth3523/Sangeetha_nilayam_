import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';
import { Mandala } from '../components/Luxury';
import { MarigoldToran, JasmineGarland } from '../components/Garland';
import { KuthuVilakku } from '../components/Ornaments';
import { FloatingPetals } from '../components/Atmosphere';

/** Right after the gods: our parents, in an arched gold frame over a turning mandala. */
export function ParentsBlessing() {
  const { t } = useLanguage();
  const { parentsPhoto } = invitation.images;
  const parents = invitation.family.parents;

  return (
    <section id="parents" aria-labelledby="parents-title" className="section-pad silk-saffron relative scroll-mt-16 overflow-hidden">
      <div className="sunburst pointer-events-none absolute top-[38%] left-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 animate-[rays_120s_linear_infinite] motion-reduce:animate-none" aria-hidden="true" />
      <FloatingPetals count={8} />
      <div className="container-narrow relative">
        <SectionHeading id="parents-title" eyebrow={t.parents.eyebrow} title={t.parents.heading} tone="saffron" />

        <m.figure
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Mandala className="pointer-events-none absolute top-[42%] left-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 text-white/45" />
          <MarigoldToran className="relative z-10 mx-auto -mb-8 w-[112%] -translate-x-[5%] drop-shadow-[0_6px_6px_rgb(0_0_0/0.3)]" swags={3} />
          <div className="shine-frame relative rounded-t-[999px] rounded-b-[2rem] shadow-[0_30px_60px_-20px_rgb(120_50_0/0.6)]">
            <SmartImage photo={parentsPhoto} className="rounded-t-[999px] rounded-b-[1.6rem]" sizes="(min-width: 640px) 384px, 88vw" />
          </div>
          <KuthuVilakku className="absolute -bottom-2 -left-10 z-10 hidden h-28 w-14 drop-shadow-[0_6px_8px_rgb(0_0_0/0.35)] min-[400px]:block" />
          <KuthuVilakku className="absolute -right-10 -bottom-2 z-10 hidden h-28 w-14 drop-shadow-[0_6px_8px_rgb(0_0_0/0.35)] min-[400px]:block" />

          <figcaption className="relative mt-8 text-center">
            <p className="eyebrow text-emerald-deep!">{t.family.parents}</p>
            <p lang="en" className="mt-2 font-display text-2xl font-semibold text-emerald-deep sm:text-3xl">
              {parents.map((p) => p.name).join('  &  ')}
            </p>
            <p className="mx-auto mt-3 max-w-sm font-display text-lg text-charcoal italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-base [:lang(ta)_&]:not-italic">
              {t.parents.caption}
            </p>
          </figcaption>
        </m.figure>
      </div>
      <JasmineGarland className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full opacity-90" />
    </section>
  );
}
