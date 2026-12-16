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
      {eyebrow && (
        <m.p
          className={`eyebrow mb-3 ${eyebrowColor}`}
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {eyebrow}
        </m.p>
      )}
      <m.h2
        initial={{ opacity: 0, filter: 'blur(10px)', scale: 1.06 }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        id={id} className={`font-display text-[1.85rem] leading-tight ${titleColor} sm:text-4xl md:text-[2.75rem] [:lang(ta)_&]:text-[1.4rem] [:lang(ta)_&]:sm:text-3xl [:lang(ta)_&]:md:text-[2.2rem]`}>
        {title}
      </m.h2>
      <m.div
        className={`mt-5 w-48 ${center ? 'mx-auto' : ''}`}
        initial={{ clipPath: 'inset(0 50% 0 50%)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Divider className="h-6 w-48" />
      </m.div>
      {subtitle && <div className={`mt-5 md:text-lg ${tone === 'night' ? 'text-jasmine/80' : 'text-charcoal-soft'}`}>{subtitle}</div>}
    </m.header>
  );
}
