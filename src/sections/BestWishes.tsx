import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from '../components/SectionHeading';
import { Mandala } from '../components/Luxury';
import { Lotus } from '../components/Ornaments';
import { GoldParticles } from '../components/Atmosphere';

/** "Best Wishes" from close family and friends — names exactly as supplied. */
export function BestWishes() {
  const { t } = useLanguage();
  const names = invitation.family.bestWishes;

  return (
    <section id="wishes" aria-labelledby="wishes-title" className="section-pad silk-emerald relative scroll-mt-16 overflow-hidden text-jasmine">
      <Mandala className="pointer-events-none absolute -top-32 -left-32 w-96 text-zari/15" />
      <Mandala className="pointer-events-none absolute -right-32 -bottom-32 w-96 text-zari/15" />
      <GoldParticles count={12} />
      <div className="container-narrow relative">
        <SectionHeading id="wishes-title" eyebrow={t.bestWishes.eyebrow} title={t.bestWishes.heading} tone="night" />

        <ul className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:gap-5">
          {names.map((p, i) => (
            <m.li
              key={p.name}
              className="shine-frame rounded-[1.4rem]"
              initial={{ opacity: 0, y: 30, rotateX: -25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 800 }}
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[1.1rem] bg-[linear-gradient(160deg,#0f6a47,#063524)] px-3 py-6 text-center sm:py-8">
                <Lotus className="h-6 w-10 text-turmeric" />
                <span lang="en" className="zari-text mt-2 font-display text-lg leading-snug font-semibold sm:text-2xl">
                  {p.name}
                </span>
              </div>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
