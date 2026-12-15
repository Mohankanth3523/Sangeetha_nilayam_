import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { LanguageSwitcher } from './LanguageSwitcher';

export const NAV_IDS = ['blessings', 'family', 'home', 'invitation', 'schedule', 'location'] as const;

export function Header() {
  const { t, pick } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = NAV_IDS.map((id) => ({ id, label: t.nav[id] }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'border-b border-zari/30 bg-emerald-night/85 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md' : 'bg-gradient-to-b from-black/55 to-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <a href="#top" className="min-w-0 truncate font-display text-[0.9rem] font-semibold text-charcoal sm:text-lg sm:tracking-wide">
          <span className={scrolled ? 'zari-text' : 'text-turmeric'}>{pick(invitation.houseName)}</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className={`flex items-center gap-6 text-sm ${'text-jasmine/90'}`}>
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition-colors hover:text-marigold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher dark />
          <button
            type="button"
            className="glass-dark flex h-11 w-11 items-center justify-center rounded-full text-jasmine lg:hidden"
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="glass-dark mx-4 mb-3 overflow-hidden rounded-2xl bg-emerald-night/90 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="grid grid-cols-2 gap-1 p-3">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-center rounded-xl text-center text-jasmine transition hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
