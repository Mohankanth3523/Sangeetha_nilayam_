import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappHref } from '../lib/share';

/**
 * Opens WhatsApp (app on phones, WhatsApp Web on desktop) with a prepared
 * invitation message and the website link, in the current language.
 * The link is built at click time so it always carries the live URL.
 */
export function WhatsAppShare({ className = '' }: { className?: string }) {
  const { lang, t } = useLanguage();
  return (
    <a
      href={whatsappHref(lang)}
      onClick={(e) => {
        e.currentTarget.href = whatsappHref(lang);
      }}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-gold ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {t.final.share}
    </a>
  );
}
