import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { DoorOpen, SkipForward } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMusic } from '../context/MusicContext';
import { invitation } from '../config/invitation';
import { playEffect } from '../hooks/useAudio';
import { KuthuVilakku, Kolam } from './Ornaments';
import { MarigoldToran } from './Garland';
import { LanguageSwitcher } from './LanguageSwitcher';

type Phase = 'closed' | 'opening' | 'entering';

interface Props {
  /** called when the doors start opening, so the site can mount behind them */
  onOpenStart: () => void;
  /** called when the intro has fully finished */
  onDone: () => void;
}

const EASE = [0.65, 0, 0.35, 1] as const;
const SMOOTH = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------
   Brass-clad temple door: polished gold metal, repoussé panels,
   raised bosses, brushed-metal grain and a moving specular sheen.
------------------------------------------------------------------- */
function Boss({ size = 10 }: { size?: number }) {
  return (
    <span
      className="block rounded-full"
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle at 35% 30%, #fffbe0 0%, #f5d77a 30%, #b8902f 70%, #7d6420 100%)',
        boxShadow: '0 1px 2px rgb(0 0 0 / 0.45)',
      }}
    />
  );
}

function Panel({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <div
      className={`absolute flex items-center justify-center rounded-[6px] ${className}`}
      style={{
        background: 'linear-gradient(160deg, #f3d98d 0%, #d9b257 38%, #b8912f 70%, #e6c46e 100%)',
        boxShadow: 'inset 2px 2px 3px rgb(255 248 214 / 0.85), inset -2px -2px 4px rgb(80 60 10 / 0.55), 0 2px 5px rgb(0 0 0 / 0.35)',
      }}
    >
      {children}
    </div>
  );
}

function Rosette() {
  return (
    <svg viewBox="0 0 60 60" className="h-[62%] w-[62%]" aria-hidden="true">
      <defs>
        <radialGradient id="ros-g" cx="0.35" cy="0.3">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="0.5" stopColor="#e2bd5c" />
          <stop offset="1" stopColor="#9c7a26" />
        </radialGradient>
      </defs>
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx="30" cy="14" rx="5.5" ry="12" fill="url(#ros-g)" stroke="#8c6c1f" strokeWidth="0.6" transform={`rotate(${i * 30} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="8" fill="url(#ros-g)" stroke="#8c6c1f" strokeWidth="0.8" />
      <circle cx="28" cy="28" r="2.5" fill="#fffbe6" opacity="0.8" />
    </svg>
  );
}

function DoorLeaf({ side }: { side: 'left' | 'right' }) {
  const studSide = side === 'left' ? { right: '5%' } : { left: '5%' };
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        borderTopLeftRadius: side === 'left' ? '100% 36%' : 0,
        borderTopRightRadius: side === 'right' ? '100% 36%' : 0,
        background: 'linear-gradient(100deg, #9c7a28 0%, #d8b250 18%, #f6dc8e 34%, #d1a945 52%, #a9862c 74%, #e5c36b 100%)',
        boxShadow:
          side === 'left'
            ? 'inset -14px 0 22px -12px rgb(40 30 0 / 0.65), inset 0 0 0 2px #8f7024'
            : 'inset 14px 0 22px -12px rgb(40 30 0 / 0.65), inset 0 0 0 2px #8f7024',
      }}
    >
      {/* brushed-metal grain */}
      <svg className="absolute inset-0 h-full w-full opacity-35 mix-blend-overlay" aria-hidden="true">
        <filter id={`grain-${side}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves="2" seed={side === 'left' ? 3 : 8} />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0.9 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${side})`} />
      </svg>

      <Panel className="inset-x-[13%] top-[10%] h-[22%] rounded-t-full">
        <Rosette />
      </Panel>
      <Panel className="inset-x-[13%] top-[36%] h-[24%]">
        <div className="grid grid-cols-3 gap-[22%] p-[18%]">
          {Array.from({ length: 9 }).map((_, i) => (
            <Boss key={i} size={7} />
          ))}
        </div>
      </Panel>
      <Panel className="inset-x-[13%] top-[64%] bottom-[6%]">
        <Rosette />
      </Panel>

      <div className="absolute inset-y-[8%] flex flex-col justify-between" style={studSide}>
        {Array.from({ length: 7 }).map((_, i) => (
          <Boss key={i} size={9} />
        ))}
      </div>

      <span
        className="absolute top-[50%] h-7 w-7 -translate-y-1/2 rounded-full border-[3px]"
        style={{ [side === 'left' ? 'right' : 'left']: '13%', borderColor: '#f3d98d', boxShadow: '0 3px 4px rgb(0 0 0 / 0.5), inset 0 0 2px rgb(80 60 10 / 0.6)' }}
      />
      <m.div
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[rgb(255_250_220/0.45)] to-transparent"
        initial={{ x: '-120%' }}
        animate={{ x: '360%' }}
        transition={{ duration: 3.2, delay: side === 'left' ? 2.2 : 2.4, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
      />
    </div>
  );
}

/* Soft out-of-focus lights in the night background, like distant diyas. */
function Bokeh() {
  const lights = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: (i * 47 + 7) % 100,
        top: (i * 31 + 11) % 92,
        size: 18 + ((i * 13) % 60),
        o: 0.25 + ((i * 7) % 10) / 22,
        dx: ((i % 5) - 2) * 8,
        delay: (i * 0.7) % 8,
        hue: i % 3,
      })),
    [],
  );
  const tones = ['255 190 80', '255 214 120', '247 160 60'];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {lights.map((l, i) => (
        <span
          key={i}
          className="absolute animate-bokeh rounded-full motion-reduce:animate-none"
          style={
            {
              left: `${l.left}%`,
              top: `${l.top}%`,
              width: l.size,
              height: l.size,
              background: `radial-gradient(circle, rgb(${tones[l.hue]} / 0.9) 0%, rgb(${tones[l.hue]} / 0.35) 45%, transparent 70%)`,
              filter: `blur(${l.size > 50 ? 6 : 2}px)`,
              animationDelay: `${l.delay}s`,
              '--o': l.o,
              '--dx': `${l.dx}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* Marigold and jasmine petals bursting out of the doorway as it opens. */
function PetalBurst() {
  const petals = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const a = (i / 34) * Math.PI * 2 + (i % 3) * 0.2;
        const dist = 160 + ((i * 37) % 220);
        return {
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist * 0.8 - 40,
          r: ((i * 53) % 540) - 270,
          c: ['#f7931e', '#ffc928', '#fffdf4', '#f4a52a', '#ffd23f'][i % 5],
          s: 7 + (i % 4) * 2,
          d: (i % 6) * 0.04,
        };
      }),
    [],
  );
  return (
    <div className="pointer-events-none absolute top-1/2 left-1/2 z-30" aria-hidden="true">
      {petals.map((p, i) => (
        <m.span
          key={i}
          className="absolute block rounded-[60%_0_60%_0]"
          style={{ width: p.s, height: p.s * 1.4, background: p.c, boxShadow: '0 1px 3px rgb(0 0 0 / 0.25)' }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 140], opacity: [0, 1, 0], rotate: p.r, scale: 1 }}
          transition={{ duration: 2.4, delay: 0.35 + p.d, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

export function DoorIntro({ onOpenStart, onDone }: Props) {
  const { t, lang } = useLanguage();
  const music = useMusic();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('closed');
  const [visible, setVisible] = useState(true);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const finish = () => {
    setVisible(false);
    document.body.style.overflow = '';
  };

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    playEffect(invitation.audio.doorOpen, 0.6);
    void music.play(); // explicit tap, so music may start
    onOpenStart();
    if (reduce) {
      timers.current.push(window.setTimeout(finish, 300));
      return;
    }
    timers.current.push(window.setTimeout(() => setPhase('entering'), 1700));
    timers.current.push(window.setTimeout(finish, 2900));
  };

  const skip = () => {
    onOpenStart();
    finish();
  };

  const opened = phase !== 'closed';
  const entering = phase === 'entering';

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <m.section
          key="door-intro"
          aria-label={invitation.houseName[lang]}
          className="fixed inset-0 z-50 overflow-hidden bg-night text-jasmine"
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.7 }}
        >
          {/* ---------- the set: slow camera push-in, then a dolly through the door ---------- */}
          <m.div
            className="absolute inset-0"
            initial={{ scale: 1.12, opacity: 0 }}
            animate={entering ? { scale: 3.2, opacity: 1 } : { scale: 1, opacity: 1 }}
            transition={entering ? { duration: 1.3, ease: [0.7, 0, 0.84, 0] } : { duration: 3.5, ease: SMOOTH }}
            style={{ transformOrigin: '50% 50%' }}
          >
            {/* night with warm glow from the doorway */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 70% 55% at 50% 52%, rgb(255 176 70 / 0.38) 0%, rgb(242 154 46 / 0.12) 40%, transparent 70%), radial-gradient(ellipse at 50% 120%, rgb(247 179 43 / 0.25), transparent 60%), linear-gradient(180deg, #0b0b0b 0%, #151410 55%, #1b1912 100%)',
              }}
            />
            {/* real temple lamps glowing softly in the night behind the door */}
            <img
              src={invitation.decor.lampsNight.src}
              srcSet={`${invitation.decor.lampsNight.srcSmall} 760w, ${invitation.decor.lampsNight.src} 1600w`}
              sizes="100vw"
              alt=""
              aria-hidden="true"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen blur-[2px]"
            />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-night/80 to-transparent" aria-hidden="true" />
            <Bokeh />

            {/* polished stone floor with reflected light */}
            <div
              className="absolute inset-x-0 bottom-0 h-[38%] sm:h-[31%]"
              style={{
                background:
                  'radial-gradient(ellipse 45% 60% at 50% 0%, rgb(255 205 110 / 0.42), transparent 70%), linear-gradient(180deg, #26231a 0%, #121210 100%)',
              }}
            />
            {/* white rice-flour kolam lying on the floor, in perspective */}
            <div className="absolute bottom-[22%] left-1/2 w-[min(70vw,480px)] -translate-x-1/2 sm:bottom-[14%]" style={{ perspective: 600 }}>
              <div style={{ transform: "rotateX(72deg)", transformOrigin: '50% 100%' }}>
                <Kolam className="w-full text-[#fff8e6] opacity-80 drop-shadow-[0_0_6px_rgb(255_240_200/0.6)]" />
              </div>
            </div>

            {/* ---------- doorway ---------- */}
            <div className="absolute inset-x-0 top-[17%] bottom-[37%] flex items-end justify-center sm:top-[25%] sm:bottom-[30%]">
              <div className="relative" style={{ aspectRatio: '3 / 4.4', height: 'min(100%, 78vw, 560px)' }}>
                {/* brass lamps, each lighting the wall around it */}
                {[
                  { pos: { left: '-34%' }, delay: 0 },
                  { pos: { right: '-34%' }, delay: 0.4 },
                ].map((lamp, i) => (
                  <div key={i} className="absolute bottom-[-5%] z-10 h-[36%]" style={{ ...lamp.pos, aspectRatio: '120 / 260' }}>
                    <span
                      className="absolute top-[-40%] left-1/2 h-[100%] w-[300%] -translate-x-1/2 animate-breathe rounded-full motion-reduce:animate-none"
                      style={{ background: 'radial-gradient(circle, rgb(255 196 90 / 0.6), transparent 62%)', animationDelay: `${lamp.delay}s` }}
                    />
                    <KuthuVilakku className="relative h-full w-full drop-shadow-[0_8px_10px_rgb(0_0_0/0.6)]" />
                  </div>
                ))}

                {/* carved stone-and-gold frame */}
                <div
                  className="absolute -inset-x-[10%] -top-[8%] bottom-0 rounded-t-[50%_26%]"
                  style={{
                    background: 'linear-gradient(90deg, #d9bf86 0%, #f7e7bd 20%, #e2c483 50%, #f7e7bd 80%, #d9bf86 100%)',
                    boxShadow:
                      '0 40px 80px -20px rgb(0 0 0 / 0.85), inset 0 0 0 4px #b8902f, inset 0 0 0 10px #f3dfa8, inset 0 0 0 12px #c9a043, inset 0 0 24px 14px rgb(120 90 20 / 0.35)',
                  }}
                />

                {/* the opening */}
                <div className="absolute inset-0 rounded-t-[50%_22%]" style={{ perspective: 1100 }}>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-t-[50%_22%]"
                    style={{ background: 'radial-gradient(ellipse at 50% 60%, #ffffff 0%, #fff3c4 25%, #ffd23f 55%, #f29a2e 100%)' }}
                  >
                    {/* volumetric light rays inside the home */}
                    <m.div
                      className="absolute top-1/2 left-1/2 h-[260%] w-[260%] animate-rays motion-reduce:animate-none"
                      style={{
                        marginLeft: '-130%',
                        marginTop: '-130%',
                        background: 'repeating-conic-gradient(from 0deg, rgb(255 255 255 / 0.6) 0deg 4deg, transparent 4deg 16deg)',
                        maskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
                        WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
                      }}
                      animate={{ opacity: opened ? 0.85 : 0.15 }}
                      transition={{ duration: 1.2 }}
                    />
                  </div>

                  {/* light leaking through the crack between the doors */}
                  <m.div
                    className="absolute inset-y-[2%] left-1/2 z-10 w-[5px] -translate-x-1/2 rounded-full bg-white"
                    style={{ boxShadow: '0 0 18px 6px rgb(255 230 160 / 0.9), 0 0 60px 20px rgb(247 179 43 / 0.45)' }}
                    animate={opened ? { opacity: 0 } : { opacity: [0.65, 1, 0.65] }}
                    transition={opened ? { duration: 0.3 } : { duration: 2.6, repeat: Infinity }}
                  />

                  <m.div
                    className="absolute inset-y-0 left-0 w-1/2"
                    style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                    animate={opened && !reduce ? { rotateY: 112 } : { rotateY: 0 }}
                    transition={{ duration: 1.8, ease: EASE }}
                  >
                    <DoorLeaf side="left" />
                  </m.div>
                  <m.div
                    className="absolute inset-y-0 right-0 w-1/2"
                    style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                    animate={opened && !reduce ? { rotateY: -112 } : { rotateY: 0 }}
                    transition={{ duration: 1.8, ease: EASE }}
                  >
                    <DoorLeaf side="right" />
                  </m.div>
                </div>

                {/* marigold toran with mango leaves */}
                <MarigoldToran className="absolute -top-[6%] left-[-8%] z-20 w-[116%] drop-shadow-[0_6px_6px_rgb(0_0_0/0.5)]" />

                {/* name plate on the lintel */}
                <m.div
                  className="absolute -top-[19%] left-1/2 z-30 w-max -translate-x-1/2 rounded-md px-4 py-1.5 text-center"
                  style={{
                    background: 'linear-gradient(180deg, #fff6d8, #f3d98d)',
                    boxShadow: '0 6px 18px rgb(0 0 0 / 0.5), inset 0 0 0 1px #b8902f, inset 0 0 0 3px #fff6d8, inset 0 0 0 4px #c9a043',
                  }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1.4 }}
                >
                  <p className="font-display text-[0.8rem] font-semibold tracking-[0.18em] text-charcoal uppercase sm:text-base">{invitation.houseName.en}</p>
                  <p lang="ta" className="font-tamil text-[0.72rem] font-semibold text-gold-deep sm:text-sm">
                    {invitation.houseName.ta}
                  </p>
                </m.div>

                {/* threshold step */}
                <div
                  className="absolute -bottom-[3.5%] -left-[13%] z-10 h-[4%] w-[126%] rounded-sm"
                  style={{ background: 'linear-gradient(180deg, #f7e7bd, #cfb06a)', boxShadow: '0 10px 20px rgb(0 0 0 / 0.6)' }}
                />
              </div>
            </div>

            {/* flood of light as the doors part */}
            <m.div
              className="pointer-events-none absolute inset-0 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: opened ? (entering ? 1 : 0.55) : 0 }}
              transition={{ duration: entering ? 0.9 : 1.6, delay: opened && !entering ? 0.5 : 0 }}
              style={{ background: 'radial-gradient(circle at 50% 55%, rgb(255 255 255 / 0.95), rgb(255 226 150 / 0.55) 35%, transparent 70%)' }}
            />
          </m.div>

          {opened && !reduce && <PetalBurst />}

          {/* ---------- cinematic letterbox ---------- */}
          {(['top-0', 'bottom-0'] as const).map((pos) => (
            <m.div
              key={pos}
              className={`absolute inset-x-0 ${pos} z-40 bg-black`}
              initial={{ height: '14vh' }}
              animate={{ height: opened ? '0vh' : '6vh' }}
              transition={{ duration: opened ? 1 : 2.4, ease: SMOOTH, delay: opened ? 0.2 : 0.5 }}
            />
          ))}

          {/* ---------- titles & controls (outside the camera move) ---------- */}
          <m.div
            className="relative z-50 flex h-full flex-col items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex w-full items-center justify-between">
              <LanguageSwitcher dark />
              <button
                type="button"
                onClick={skip}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-medium text-jasmine backdrop-blur transition hover:bg-white/20"
              >
                {t.intro.skip}
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <m.div
              className="mt-3 text-center"
              initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 2, delay: 0.4, ease: SMOOTH }}
            >
              <p lang="ta" className="font-tamil text-[1.1rem] font-semibold text-turmeric drop-shadow-[0_0_14px_rgb(255_200_80/0.75)] sm:text-2xl">
                {invitation.divineBlessing.ta}
              </p>
              <p className="mt-0.5 font-display text-[0.72rem] tracking-[0.22em] text-jasmine/85 uppercase sm:text-sm">{invitation.divineBlessing.en}</p>
              <m.p
                className="mt-1 text-[0.72rem] text-jasmine/65 italic sm:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 1.3 }}
              >
                {t.intro.almighty}
              </m.p>
            </m.div>

            <div className="flex-1" />

            <div className="flex flex-col items-center gap-2 text-center">
              <m.p
                className="text-[0.7rem] tracking-[0.3em] text-turmeric uppercase [:lang(ta)_&]:tracking-normal [:lang(ta)_&]:normal-case"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.8 }}
              >
                {t.intro.welcomeTo}
              </m.p>
              <m.p
                className="max-w-xs font-display text-[0.95rem] text-jasmine italic sm:max-w-md sm:text-lg [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-sm [:lang(ta)_&]:not-italic"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 2.1 }}
              >
                {t.intro.tagline}
              </m.p>
              <m.button
                type="button"
                onClick={open}
                disabled={opened}
                className="btn relative mt-1 px-7 text-base font-semibold text-charcoal"
                style={{
                  background: 'linear-gradient(135deg, #ffe08a 0%, #f7b32b 50%, #f29a2e 100%)',
                  boxShadow: '0 0 30px rgb(247 179 43 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.6)',
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 2.4 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-marigold" aria-hidden="true" />
                <DoorOpen className="h-5 w-5" aria-hidden="true" />
                {t.intro.open}
              </m.button>
              <p className="text-[0.7rem] text-jasmine/60">♪ {t.intro.musicHint}</p>
            </div>
          </m.div>
        </m.section>
      )}
    </AnimatePresence>
  );
}
