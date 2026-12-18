import { m } from 'framer-motion';
import { useState } from 'react';
import { Navigation, MapPin, ExternalLink, Bus, Copy, Check } from 'lucide-react';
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
  const { mapsUrl, address, busRoutes } = invitation.location;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address.join(' '));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: the address stays visible to copy by hand */
    }
  };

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
            {address ? (
              <div className="mx-auto max-w-md rounded-2xl bg-cream/70 px-5 py-5 ring-1 ring-gold/40">
                <p className="eyebrow mb-3 flex items-center justify-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {t.location.addressLabel}
                </p>
                <address lang="en" className="font-display text-lg leading-relaxed text-charcoal not-italic sm:text-xl">
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <button type="button" onClick={copy} className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-gold-deep ring-1 ring-gold/60 transition hover:bg-gold/10" aria-live="polite">
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copied ? t.location.copied : t.location.copy}
                </button>
              </div>
            ) : (
              <p className="text-charcoal-soft">{t.location.addressPending}</p>
            )}

            {busRoutes.length > 0 && (
              <div className="mx-auto max-w-md rounded-2xl bg-cream/70 px-5 py-5 ring-1 ring-gold/40">
                <p className="eyebrow mb-4 flex items-center justify-center gap-1.5">
                  <Bus className="h-4 w-4" aria-hidden="true" />
                  {t.location.busLabel}
                </p>
                <div className="space-y-4">
                  {busRoutes.map((r) => (
                    <div key={r.from.en}>
                      <p className="mb-2 font-semibold text-charcoal">{pick(r.from)}</p>
                      <ul className="flex flex-wrap justify-center gap-2">
                        {r.routes.map((n) => (
                          <li key={n} className="rounded-full bg-gradient-to-r from-turmeric via-marigold to-saffron px-3.5 py-1 text-sm font-bold text-charcoal shadow-[0_4px_12px_-6px_rgb(247_179_43/0.8)]">
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
