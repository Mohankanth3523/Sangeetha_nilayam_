import { m, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { HouseShowcase } from '../components/HouseShowcase';
import { Divider } from '../components/Ornaments';
import { FloatingPetals } from '../components/Atmosphere';

/** Letter-by-letter reveal of the house name. */
function NameReveal({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  return (
    <m.span
      className="inline-block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.06 } } }}
      aria-label={text}
    >
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch, i) => (
            <m.span
              key={i}
              className="inline-block"
              variants={{ hidden: { opacity: 0, y: 30, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7 } } }}
            >
              {ch}
            </m.span>
          ))}
          {w < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </m.span>
  );
}

export function HouseIntroduction() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="section-pad silk-turmeric relative scroll-mt-16 overflow-hidden"
    >
      <FloatingPetals count={6} className="opacity-60" />
      <div className="container-wide relative">
        <header className="mb-12 text-center">
          <m.p className="eyebrow text-saffron!" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {t.house.eyebrow}
          </m.p>
          <h2 id="home-title" className="mt-4 font-display text-[2.1rem] leading-tight text-emerald font-semibold drop-shadow-[0_2px_0_rgb(255_253_244/0.8)] tracking-[0.08em] uppercase sm:text-6xl md:text-7xl">
            <NameReveal text={invitation.houseName.en} />
          </h2>
          {lang === 'ta' && (
            <m.p lang="ta" className="mt-2 font-tamil text-2xl font-semibold text-emerald sm:text-3xl" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 }}>
              {invitation.houseName.ta}
            </m.p>
          )}
          <p className="mt-3 text-charcoal-soft">{t.house.style}</p>
          <Divider className="mx-auto mt-6 h-6 w-52" />
        </header>

        <HouseShowcase photos={invitation.images.villaGallery} />

        <div className="mx-auto mt-14 max-w-3xl space-y-5 text-center">
          <m.blockquote
            className="font-display text-2xl leading-snug text-charcoal italic sm:text-3xl [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-xl [:lang(ta)_&]:not-italic [:lang(ta)_&]:sm:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            “{t.house.story}”
          </m.blockquote>
          <m.p className="text-lg text-charcoal-soft" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>
            {t.house.invite}
          </m.p>
        </div>
      </div>
    </section>
  );
}
