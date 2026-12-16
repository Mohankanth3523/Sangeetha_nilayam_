import { useRef } from 'react';
import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useMusic } from '../context/MusicContext';
import { invitation } from '../config/invitation';

/**
 * The family's own video clips. Nothing plays until a guest taps play.
 * While a clip plays the background song pauses, and it resumes afterwards.
 */
export function VideoMoments() {
  const { pick } = useLanguage();
  const music = useMusic();
  const resumeMusic = useRef(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  const onPlay = (i: number) => {
    refs.current.forEach((v, j) => j !== i && v && !v.paused && v.pause());
    if (music.isPlaying) {
      resumeMusic.current = true;
      music.pause();
    }
  };
  const onStop = () => {
    if (refs.current.some((v) => v && !v.paused)) return;
    if (resumeMusic.current) {
      resumeMusic.current = false;
      void music.play();
    }
  };

  return (
    <ul className="mx-auto mb-16 grid max-w-3xl gap-8 sm:grid-cols-2">
      {invitation.videos.map((v, i) => (
        <m.li
          key={v.src}
          className="mx-auto w-full max-w-[20rem]"
          initial={{ opacity: 0, y: 50, rotate: i ? 2 : -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <figure>
            <div className="shine-frame rounded-[1.6rem] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.75)]">
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="block aspect-[478/850] w-full rounded-[1.25rem] bg-emerald-night object-cover"
                src={v.src}
                poster={v.poster}
                controls
                playsInline
                preload="none"
                aria-label={pick(v.caption)}
                onPlay={() => onPlay(i)}
                onPause={onStop}
                onEnded={onStop}
              />
            </div>
            <figcaption className="mt-3 text-center font-display text-lg text-jasmine/90 italic [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-base [:lang(ta)_&]:not-italic">
              {pick(v.caption)}
            </figcaption>
          </figure>
        </m.li>
      ))}
    </ul>
  );
}
