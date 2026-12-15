import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../translations';

const OPTIONS: { value: Lang; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'ta', label: 'தமிழ்' },
];

/** Segmented English / தமிழ் toggle. Switches instantly without reloading. */
export function LanguageSwitcher({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="radiogroup" aria-label={t.nav.switchLanguage} className={`inline-flex rounded-full p-1 text-sm ${dark ? 'border border-white/25 bg-white/10 backdrop-blur' : 'glass'} ${className}`}>
      {OPTIONS.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            lang={o.value}
            onClick={() => setLang(o.value)}
            className={`min-h-9 rounded-full px-2.5 text-[0.8rem] font-medium sm:px-3.5 sm:text-sm transition-colors duration-300 ${
              active ? 'bg-gradient-to-br from-turmeric to-marigold text-charcoal shadow-sm' : dark ? 'text-jasmine/80 hover:text-jasmine' : 'text-charcoal-soft hover:text-charcoal'
            } ${o.value === 'ta' ? 'font-tamil' : ''}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
