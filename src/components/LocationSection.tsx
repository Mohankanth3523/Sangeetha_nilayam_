import { m } from 'framer-motion';
import { Navigation, MapPin, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from './SectionHeading';
import { Kolam } from './Ornaments';

/** Stylised map illustration — decorative only; it does not claim a real geography. */
function MapIllustration() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#ead2a4" strokeWidth="0.6" />
        </pattern>
        <radialGradient id="map-glow">
          <stop offset="0" stopColor="#f6de91" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6de91" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="#fff8e9" />
      <rect width="400" height="260" fill="url(#map-grid)" />
      <g fill="none" stroke="#e8cf9f" strokeLinecap="round">
        <path d="M-10 190 C 80 170, 140 200, 210 150 S 330 90, 420 110" strokeWidth="14" />
        <path d="M60 -10 C 90 80, 120 120, 210 150 S 260 230, 250 280" strokeWidth="9" />
        <path d="M300 -10 C 290 60, 320 100, 330 270" strokeWidth="6" />
      </g>
      <g fill="none" stroke="#fffdf6" strokeDasharray="6 8" strokeWidth="1.5">
        <path d="M-10 190 C 80 170, 140 200, 210 150 S 330 90, 420 110" />
      </g>
      <circle cx="210" cy="138" r="60" fill="url(#map-glow)" />
    </svg>
  );
}

export function LocationSection() {
  const { t, pick } = useLanguage();
  const { mapsUrl, address } = invitation.location;

  return (
    <section id="location" aria-labelledby="location-title" className="section-pad silk-leaf scroll-mt-16">
      <div className="container-narrow">
        <SectionHeading id="location-title" eyebrow={t.location.eyebrow} title={t.location.heading} tone="night" />

        <m.div
          className="zari-frame overflow-hidden rounded-[2rem] bg-warm-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
        >
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="relative block aspect-[16/10] sm:aspect-[16/8]" aria-label={`${t.location.openMaps} ${t.location.newTab}`}>
            <MapIllustration />
            <m.div
              className="absolute top-[53%] left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="rounded-full bg-warm-white px-3 py-1 font-display text-sm font-semibold whitespace-nowrap text-charcoal shadow-soft ring-1 ring-gold/50">
                {pick(invitation.houseName)}
              </span>
              <MapPin className="mt-1 h-10 w-10 fill-orange-soft text-gold-deep drop-shadow" aria-hidden="true" />
            </m.div>
            <Kolam className="absolute -right-6 -bottom-6 h-28 w-28 text-gold/30" />
          </a>

          <div className="space-y-5 p-6 text-center sm:p-8">
            <p className="text-charcoal-soft">{address ? pick(address) : t.location.addressPending}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <Navigation className="h-5 w-5" aria-hidden="true" />
                {t.location.directions}
                <span className="sr-only">{t.location.newTab}</span>
              </a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <ExternalLink className="h-5 w-5" aria-hidden="true" />
                {t.location.openMaps}
                <span className="sr-only">{t.location.newTab}</span>
              </a>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
