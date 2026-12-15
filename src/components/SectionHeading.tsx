import { m } from 'framer-motion';
import type { ReactNode } from 'react';
import { Divider } from './Ornaments';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  id?: string;
  align?: 'center' | 'left';
  /** colour treatment for light, saffron or night backgrounds */
  tone?: 'light' | 'saffron' | 'night';
}

export function SectionHeading({ eyebrow, title, subtitle, id, align = 'center', tone = 'light' }: Props) {
  const eyebrowColor = tone === 'saffron' ? 'text-white! drop-shadow' : tone === 'night' ? 'text-turmeric!' : '';
  const titleColor = tone === 'night' ? 'zari-text drop-shadow-[0_2px_10px_rgb(0_0_0/0.35)]' : 'text-charcoal';
  const center = align === 'center';
  return (
    <m.header
      className={`mb-10 md:mb-14 ${center ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <p className={`eyebrow mb-3 ${eyebrowColor}`}>{eyebrow}</p>}
      <h2 id={id} className={`font-display text-[1.85rem] leading-tight ${titleColor} sm:text-4xl md:text-[2.75rem] [:lang(ta)_&]:text-[1.4rem] [:lang(ta)_&]:sm:text-3xl [:lang(ta)_&]:md:text-[2.2rem]`}>
        {title}
      </h2>
      <Divider className={`mt-5 h-6 w-48 ${center ? 'mx-auto' : ''}`} />
      {subtitle && <div className={`mt-5 md:text-lg ${tone === 'night' ? 'text-jasmine/80' : 'text-charcoal-soft'}`}>{subtitle}</div>}
    </m.header>
  );
}
