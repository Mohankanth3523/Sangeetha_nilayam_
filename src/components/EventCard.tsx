import { m } from 'framer-motion';
import { CalendarDays, Clock } from 'lucide-react';
import type { EventDay } from '../config/invitation';
import { invitation } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';
import { Corner } from './Ornaments';

const dayPhoto = { homam: invitation.decor.homam, pooja: invitation.decor.kalasam } as const;

export function EventCard({ day, index }: { day: EventDay; index: number }) {
  const { pick, lang } = useLanguage();
  const other = lang === 'en' ? 'ta' : 'en';
  const photo = dayPhoto[day.visual];

  return (
    <m.article
      className="zari-frame relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-b from-jasmine to-ivory"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      aria-labelledby={`${day.id}-title`}
    >
      {/* real ceremony photograph */}
      <div className="group relative aspect-[16/10] overflow-hidden">
        <img
          src={photo.src}
          srcSet={`${photo.srcSmall} 760w, ${photo.src} 1600w`}
          sizes="(min-width: 768px) 480px, 92vw"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-[1.6s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_32_26/0.35)_0%,transparent_35%,transparent_55%,rgb(5_32_26/0.85)_100%)]" />
        <span className="absolute top-4 left-4 rounded-full bg-gradient-to-r from-saffron to-marigold px-4 py-1.5 text-sm font-semibold tracking-wide text-white shadow-[0_4px_12px_rgb(0_0_0/0.35)]">
          {pick(day.dayLabel)}
        </span>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-4 text-center">
          <h3 id={`${day.id}-title`} className="font-display text-2xl text-jasmine drop-shadow-[0_2px_8px_rgb(0_0_0/0.6)] sm:text-[1.8rem] [:lang(ta)_&]:text-xl">
            {pick(day.heading)}
          </h3>
          <p lang={other} className={`text-sm text-turmeric ${other === 'ta' ? 'font-tamil' : 'font-display italic'}`}>
            {day.heading[other]}
          </p>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-5 sm:p-7">
        <Corner className="absolute bottom-2 left-2 h-9 w-9 -scale-y-100" />
        <Corner className="absolute right-2 bottom-2 h-9 w-9 -scale-100" />

        <div className="mx-auto flex items-center gap-2 rounded-xl bg-emerald-deep px-4 py-2.5 text-jasmine shadow-[inset_0_0_0_1px_rgb(233_196_106/0.6)]">
          <CalendarDays className="h-5 w-5 shrink-0 text-turmeric" aria-hidden="true" />
          <time dateTime={day.isoDate} className="text-[0.95rem] font-semibold sm:text-base">
            {pick(day.date)}
          </time>
        </div>

        <ul className="mt-5 space-y-3">
          {day.items.map((item) => {
            const thumb = item.image ? invitation.decor[item.image] : null;
            return (
              <li key={item.title.en} className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 ring-1 ring-gold/40">
                {thumb && (
                  <img
                    src={thumb.srcSmall}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-xl object-cover ring-2 ring-marigold/70"
                  />
                )}
                <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-2 pl-1">
                  <div>
                    <p className="font-semibold text-charcoal">{pick(item.title)}</p>
                    <p lang={other} className={`text-xs text-charcoal-soft ${other === 'ta' ? 'font-tamil' : ''}`}>
                      {item.title[other]}
                    </p>
                  </div>
                  {item.time && (
                    <p className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap bg-gradient-to-r from-turmeric to-marigold px-3 py-1.5 text-sm font-bold text-charcoal">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {pick(item.time)}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </m.article>
  );
}
