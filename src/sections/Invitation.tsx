import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { translations, type Lang } from '../translations';
import { SectionHeading } from '../components/SectionHeading';
import { Corner, Divider, KuthuVilakku, Lotus } from '../components/Ornaments';
import { MarigoldToran } from '../components/Garland';
import { PhotoBackdrop } from '../components/Luxury';

/** The printed-style invitation card, available as separate English and Tamil versions. */
function InvitationCard({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const f = invitation.family;
  const ta = lang === 'ta';
  return (
    <article lang={lang} className={`relative overflow-hidden rounded-[1.75rem] px-6 pt-14 pb-10 text-center sm:px-12 ${ta ? 'font-tamil' : ''}`}
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #fffdf6 0%, #fff8e9 50%, #fdeccb 100%)',
        boxShadow: 'inset 0 0 0 1px #d6ae72, inset 0 0 0 8px #fffaf0, inset 0 0 0 9px rgb(214 174 114 / 0.6), 0 30px 60px -30px rgb(156 122 64 / 0.55)',
      }}
    >
      <MarigoldToran className="absolute -top-1 left-[3%] w-[94%]" swags={3} />
      <Corner className="absolute top-3 left-3 h-12 w-12 opacity-80" />
      <Corner className="absolute top-3 right-3 h-12 w-12 -scale-x-100 opacity-80" />
      <Corner className="absolute bottom-3 left-3 h-12 w-12 -scale-y-100 opacity-80" />
      <Corner className="absolute right-3 bottom-3 h-12 w-12 -scale-100 opacity-80" />

      <p className="mt-16 font-tamil text-lg font-semibold text-gold-deep sm:mt-20" lang="ta">{invitation.divineBlessing.ta}</p>
      <p className="font-display text-sm tracking-[0.2em] text-charcoal-soft uppercase" lang="en">{invitation.divineBlessing.en}</p>

      <div className="my-5 flex items-end justify-center gap-6">
        <KuthuVilakku className="h-20 w-10" />
        <div>
          <p className="eyebrow">{t.invitation.ceremony}</p>
          <h3 className={`mt-2 text-3xl font-semibold text-charcoal sm:text-4xl ${ta ? 'font-tamil' : 'font-display tracking-[0.1em] uppercase'}`}>
            {invitation.houseName[lang]}
          </h3>
        </div>
        <KuthuVilakku className="h-20 w-10" />
      </div>

      <p className={`mx-auto max-w-lg text-charcoal ${ta ? 'text-[1.02rem] leading-8' : 'font-display text-lg leading-relaxed italic sm:text-xl'}`}>
        {t.invitation.heading}
      </p>

      <Divider className="mx-auto my-7 h-6 w-48" />

      <p className="eyebrow mb-3">{t.invitation.datesLabel}</p>
      <ul className="mx-auto grid max-w-md gap-3 sm:grid-cols-2">
        {invitation.events.map((d) => (
          <li key={d.id} className="rounded-2xl bg-warm-white/80 px-4 py-3 ring-1 ring-gold/40">
            <p className="text-sm font-semibold text-gold-deep">{d.dayLabel[lang]}</p>
            <p className="font-semibold text-charcoal">{d.date[lang]}</p>
            {d.items.map((i) => (
              <p key={i.title.en} className="mt-1 text-sm text-charcoal-soft">
                {i.title[lang]}
                {i.time && <span className="whitespace-nowrap"> · {i.time[lang]}</span>}
              </p>
            ))}
          </li>
        ))}
      </ul>

      <Lotus className="mx-auto mt-8 h-8 w-12 text-gold" />
      <p className="eyebrow mt-3 mb-1">{t.family.grandBlessing}</p>
      <p lang="en" className="font-display text-charcoal">{f.grandparents.map((p) => `Late ${p.name}`).join(' & ')}</p>
      <p className="eyebrow mt-5 mb-2">{t.invitation.hostsLabel}</p>
      <ul lang="en" className="space-y-1 font-display text-charcoal">
        <li>{f.parents.map((p) => p.name).join(' & ')}</li>
        <li>{f.members.map((p) => p.name).join(' & ')}</li>
        <li className="text-sm text-charcoal-soft">{f.children.map((p) => p.name).join(' · ')}</li>
      </ul>
      <p className="eyebrow mt-6 mb-1">{t.bestWishes.heading}</p>
      <p lang="en" className="font-display text-sm text-charcoal">{f.bestWishes.map((p) => p.name).join(' · ')}</p>
      <p className="mt-7 font-semibold text-gold-deep">{t.invitation.awaiting}</p>
    </article>
  );
}

export function Invitation() {
  const { t, lang } = useLanguage();
  const [cardLang, setCardLang] = useState<Lang>(lang);
  useEffect(() => setCardLang(lang), [lang]);

  const tabs: { value: Lang; label: string }[] = [
    { value: 'en', label: t.invitation.cardEnglish },
    { value: 'ta', label: t.invitation.cardTamil },
  ];

  return (
    <section id="invitation" aria-labelledby="invitation-title" className="section-pad relative isolate scroll-mt-16 overflow-hidden bg-emerald-night">
      <PhotoBackdrop photo={invitation.decor.garlands} veil="bg-[linear-gradient(180deg,rgb(5_32_26/0.88)_0%,rgb(5_32_26/0.6)_30%,rgb(5_32_26/0.65)_70%,rgb(5_32_26/0.92)_100%)]" />
      <div className="container-narrow relative">
        <SectionHeading id="invitation-title" eyebrow={t.invitation.eyebrow} title={t.invitation.ceremony} tone="night" />

        <div role="tablist" aria-label={t.invitation.cardLanguage} className="glass-dark mx-auto mb-8 flex w-fit rounded-full p-1">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`card-tab-${tab.value}`}
              aria-selected={cardLang === tab.value}
              aria-controls="invitation-card"
              lang={tab.value}
              onClick={() => setCardLang(tab.value)}
              className={`min-h-10 rounded-full px-5 text-sm font-medium transition ${
                cardLang === tab.value ? 'bg-gradient-to-br from-turmeric via-marigold to-saffron text-charcoal shadow-[0_4px_16px_rgb(247_179_43/0.5)]' : 'text-jasmine/85 hover:text-jasmine'
              } ${tab.value === 'ta' ? 'font-tamil' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div id="invitation-card" role="tabpanel" aria-labelledby={`card-tab-${cardLang}`}>
          <AnimatePresence mode="wait">
            <m.div
              key={cardLang}
              initial={{ opacity: 0, rotateX: -8, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
              style={{ transformPerspective: 1200 }}
            >
              <div className="zari-frame rounded-[2rem] bg-gradient-to-br from-[#fff3c4] via-zari to-saffron p-[5px]">
                <InvitationCard lang={cardLang} />
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
