import { invitation } from '../config/invitation';
import { translations, type Lang } from '../translations';

/** The public URL guests should open. Uses the real domain when deployed. */
export function getShareUrl(): string {
  const { hostname, origin, pathname } = window.location;
  const isLocal = /^(localhost|127\.|192\.168\.|10\.|\[::1\])/.test(hostname);
  if (!isLocal) return origin + pathname;
  return invitation.siteUrl || origin + pathname;
}

/** Builds the WhatsApp invitation message from the central config. */
export function buildShareMessage(lang: Lang): string {
  const t = translations[lang];
  const house = invitation.houseName[lang];
  const lines = invitation.events.map((day) => {
    const items = day.items
      .map((item) => (item.time ? `   • ${item.title[lang]} – ${item.time[lang]}` : `   • ${item.title[lang]}`))
      .join('\n');
    return `📅 *${day.date[lang]}*\n${items}`;
  });
  return [
    `🪔 *${invitation.divineBlessing[lang]}* 🪔`,
    '',
    t.share.invite(house),
    '',
    ...lines,
    '',
    t.share.open,
    getShareUrl(),
    '',
    t.share.signoff,
  ].join('\n');
}

export function whatsappHref(lang: Lang): string {
  return `https://wa.me/?text=${encodeURIComponent(buildShareMessage(lang))}`;
}
