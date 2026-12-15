import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { Photo } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';

interface Props {
  photo: Photo;
  className?: string;
  imgClassName?: string;
  /** above-the-fold images load eagerly with high priority */
  priority?: boolean;
  sizes?: string;
  /** fill the parent box instead of keeping the photo's own aspect ratio */
  fill?: boolean;
}

/**
 * Responsive image with a shimmer while loading and a graceful,
 * clearly-labelled placeholder if the file is missing.
 */
export function SmartImage({ photo, className = '', imgClassName = '', priority = false, sizes = '(min-width: 768px) 50vw, 100vw', fill = false }: Props) {
  const { pick, t } = useLanguage();
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const srcSet = photo.srcSmall ? `${photo.srcSmall} 640w, ${photo.src} 1400w` : undefined;

  return (
    <div className={`relative overflow-hidden bg-cream ${className}`} style={fill ? undefined : { aspectRatio: `${photo.width}/${photo.height}` }}>
      {state === 'loading' && (
        <div
          className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,#fff4df_20%,#fbe8c4_50%,#fff4df_80%)] bg-[length:200%_100%]"
          role="status"
          aria-label={t.image.loading}
        />
      )}
      {state === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-gold bg-cream p-4 text-center text-sm text-charcoal-soft">
          <ImageOff className="h-7 w-7 text-gold" aria-hidden="true" />
          <span>{t.image.unavailable}</span>
          <code className="text-[0.65rem] break-all opacity-70">{photo.src.split('/').pop()}</code>
        </div>
      ) : (
        <img
          src={photo.src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={pick(photo.alt)}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  );
}
