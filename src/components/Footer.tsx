import { ArrowUp, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { Lotus } from './Ornaments';

export function Footer() {
  const { t, pick } = useLanguage();
  return (
    <footer className="silk-emerald px-5 pt-12 pb-28 text-center text-jasmine sm:pb-12">
      <Lotus className="mx-auto h-8 w-12 text-zari" />
      <p className="zari-text mt-3 font-display text-2xl">{pick(invitation.houseName)}</p>
      <p lang="ta" className="mt-1 font-tamil text-sm text-turmeric">
        {invitation.divineBlessing.ta}
      </p>
      <p className="mt-4 text-sm text-jasmine/75">{t.footer.madeWith}</p>
      <a href="#top" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-zari/50 px-5 text-sm font-medium text-jasmine hover:bg-white/10">
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
        {t.footer.backToTop}
      </a>
      <div className="mx-auto mt-8 max-w-md border-t border-zari/30 pt-5">
        <p className="text-sm text-jasmine/85">
          Digital Invitation By <span className="zari-text font-semibold">{invitation.credit.name}</span>
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {invitation.credit.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:+91${phone}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-turmeric via-marigold to-saffron px-5 text-sm font-semibold text-charcoal shadow-[0_6px_18px_-6px_rgb(247_179_43/0.7)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {phone}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
