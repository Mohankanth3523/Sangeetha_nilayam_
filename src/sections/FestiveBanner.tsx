import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { PhotoBackdrop } from '../components/Luxury';
import { MarigoldToran } from '../components/Garland';

/** A cinematic, full-width band of glowing lamps between the home and the invitation. */
export function FestiveBanner() {
  const { t } = useLanguage();
  return (
    <section aria-label={t.festive.eyebrow} className="relative isolate flex min-h-[62vh] items-center overflow-hidden px-5 pt-40 pb-24 text-center sm:min-h-[70vh] sm:pt-64">
      <PhotoBackdrop
        photo={invitation.decor.diyas}
        veil="bg-[radial-gradient(ellipse_at_50%_50%,rgb(5_32_26/0.25)_0%,rgb(5_32_26/0.7)_70%),linear-gradient(180deg,rgb(5_32_26/0.75),transparent_35%,transparent_65%,rgb(5_32_26/0.8))]"
      />
      <MarigoldToran className="pointer-events-none absolute top-0 left-1/2 w-[115%] max-w-[820px] -translate-x-1/2 drop-shadow-[0_8px_8px_rgb(0_0_0/0.35)]" swags={5} />
      <div className="container-narrow relative">
        <m.p
          className="eyebrow text-turmeric! drop-shadow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          {t.festive.eyebrow}
        </m.p>
        <m.p
          className="zari-text mt-5 font-display text-3xl leading-snug italic drop-shadow-[0_4px_18px_rgb(0_0_0/0.6)] sm:text-5xl [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-2xl [:lang(ta)_&]:not-italic [:lang(ta)_&]:sm:text-4xl"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.2 }}
        >
          {t.festive.line}
        </m.p>
      </div>
    </section>
  );
}
