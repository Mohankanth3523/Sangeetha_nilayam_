import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from '../components/SectionHeading';
import { FamilySection } from '../components/FamilySection';
import { PhotoGallery } from '../components/PhotoGallery';
import { SmartImage } from '../components/SmartImage';
import { Corner } from '../components/Ornaments';
import { MarigoldToran } from '../components/Garland';

export function FamilyBlessings() {
  const { t, pick } = useLanguage();
  const { familyPhoto, eldersPhoto, familyGallery } = invitation.images;

  return (
    <section id="family" aria-labelledby="family-title" className="section-pad relative scroll-mt-16 overflow-hidden silk-emerald text-jasmine">
      <div className="container-wide">
        <SectionHeading id="family-title" eyebrow={t.family.eyebrow} title={t.family.heading} tone="night" />

        {/* main family portrait */}
        <m.figure
          className="relative mx-auto mb-16 max-w-4xl"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <MarigoldToran className="relative z-10 mx-auto -mb-10 w-[96%] drop-shadow-[0_6px_6px_rgb(0_0_0/0.25)] sm:-mb-16" swags={4} />
          <div className="zari-frame relative rounded-[1.75rem] bg-gradient-to-br from-[#fff3c4] via-zari to-marigold p-2.5 sm:p-3.5">
            <Corner className="absolute top-1 left-1 z-10 h-12 w-12" />
            <Corner className="absolute top-1 right-1 z-10 h-12 w-12 -scale-x-100" />
            <Corner className="absolute bottom-1 left-1 z-10 h-12 w-12 -scale-y-100" />
            <Corner className="absolute right-1 bottom-1 z-10 h-12 w-12 -scale-100" />
            <SmartImage photo={familyPhoto} className="rounded-[1.25rem]" sizes="(min-width: 1024px) 896px, 95vw" />
          </div>
          <figcaption className="mt-4 text-center font-display text-lg text-jasmine/85 italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
            {pick(familyPhoto.alt)}
          </figcaption>
        </m.figure>

        {/* names + elders' photo */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <m.figure
            className="mx-auto w-full max-w-sm"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1 }}
          >
            <div className="zari-frame rounded-t-[999px] rounded-b-3xl bg-gradient-to-br from-[#fff3c4] via-zari to-marigold p-2.5">
              <SmartImage photo={eldersPhoto} className="rounded-t-[999px] rounded-b-2xl" sizes="(min-width: 1024px) 384px, 90vw" />
            </div>
            <figcaption className="mt-4 text-center text-jasmine/80">{t.family.eldersCaption}</figcaption>
          </m.figure>
          <FamilySection />
        </div>

        {/* gallery */}
        <h3 className="zari-text mt-24 mb-8 text-center font-display text-2xl sm:text-3xl [:lang(ta)_&]:text-xl">{t.family.galleryHeading}</h3>
        <PhotoGallery photos={familyGallery} label={t.family.galleryHeading} />
      </div>
    </section>
  );
}
