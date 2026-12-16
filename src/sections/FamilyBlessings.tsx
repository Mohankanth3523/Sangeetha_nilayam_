import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from '../components/SectionHeading';
import { FamilySection } from '../components/FamilySection';
import { VideoMoments } from '../components/VideoMoments';
import { PhotoGallery } from '../components/PhotoGallery';
import { SmartImage } from '../components/SmartImage';
import { Corner } from '../components/Ornaments';
import { MarigoldToran } from '../components/Garland';

export function FamilyBlessings() {
  const { t, pick } = useLanguage();
  const { familyPhoto, familyGallery } = invitation.images;

  return (
    <section id="family" aria-labelledby="family-title" className="section-pad relative scroll-mt-16 overflow-hidden silk-emerald text-jasmine">
      <div className="container-wide">
        <SectionHeading id="family-title" eyebrow={t.family.eyebrow} title={t.family.heading} tone="night" />

        {/* main family portrait */}
        <m.figure
          className="relative mx-auto mb-16 max-w-xl"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <MarigoldToran className="relative z-10 mx-auto -mb-10 w-[96%] drop-shadow-[0_6px_6px_rgb(0_0_0/0.25)] sm:-mb-16" swags={4} />
          <div className="shine-frame zari-frame relative rounded-[1.75rem] p-2 sm:p-3">
            <Corner className="absolute top-1 left-1 z-10 h-12 w-12" />
            <Corner className="absolute top-1 right-1 z-10 h-12 w-12 -scale-x-100" />
            <Corner className="absolute bottom-1 left-1 z-10 h-12 w-12 -scale-y-100" />
            <Corner className="absolute right-1 bottom-1 z-10 h-12 w-12 -scale-100" />
            <SmartImage photo={familyPhoto} className="rounded-[1.25rem]" sizes="(min-width: 640px) 576px, 95vw" />
          </div>
          <figcaption className="mt-4 text-center font-display text-lg text-jasmine/85 italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:not-italic">
            {pick(familyPhoto.alt)}
          </figcaption>
        </m.figure>

        {/* family names */}
        <div className="mx-auto max-w-2xl">
          <FamilySection />
        </div>

        {/* gallery */}
        <h3 className="zari-text mt-24 mb-8 text-center font-display text-2xl sm:text-3xl [:lang(ta)_&]:text-xl">{t.family.galleryHeading}</h3>
        <VideoMoments />
        <PhotoGallery photos={familyGallery} label={t.family.galleryHeading} />
      </div>
    </section>
  );
}
