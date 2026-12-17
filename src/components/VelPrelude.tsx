import { useMemo } from 'react';
import { m } from 'framer-motion';
import { invitation } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';

/** How long the opening prelude lasts, in seconds (DoorIntro uses this too). */
export const PRELUDE_SECONDS = 4.4;
const SMOOTH = [0.22, 1, 0.36, 1] as const;

/**
 * Cinematic opening on the family's peacock-and-Vel picture:
 * out of darkness, the camera pulls back from the glowing Vel,
 * light gathers on the blade, embers rise, then a golden flash
 * hands over to the gate scene.
 */
export function VelPrelude({ onSkip }: { onSkip: () => void }) {
  const { pick } = useLanguage();
  const art = invitation.images.velPeacock;
  const embers = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        left: (i * 41 + 7) % 100,
        size: 2 + (i % 3),
        dur: 3 + ((i * 7) % 4),
        delay: 0.6 + ((i * 0.37) % 2.4),
        drift: ((i % 5) - 2) * 18,
      })),
    [],
  );

  return (
    <m.div
      className="absolute inset-0 z-[45] cursor-pointer overflow-hidden bg-black"
      onClick={onSkip}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9 } }}
    >
      {/* soft blurred fill for wide screens */}
      <img src={art.srcSmall} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
      <div className="absolute inset-0 bg-black/40" />

      {/* the picture, at full screen height, centred */}
      <div className="absolute inset-y-0 left-1/2 aspect-[1086/1448] h-full -translate-x-1/2">
        <m.img
          src={art.src}
          srcSet={`${art.srcSmall} 640w, ${art.src} 1086w`}
          sizes="(min-width: 640px) 75vh, 100vw"
          alt={pick(art.alt)}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transformOrigin: '50% 22%' }}
          initial={{ scale: 1.6, filter: 'brightness(0) saturate(0.6)' }}
          animate={{ scale: 1.02, filter: ['brightness(0) saturate(0.6)', 'brightness(0.55) saturate(0.9)', 'brightness(1.05) saturate(1.1)'] }}
          transition={{ duration: PRELUDE_SECONDS, ease: SMOOTH, filter: { duration: 2.6, times: [0, 0.4, 1] } }}
        />

        {/* rays of light fanning out from the Vel */}
        <m.div
          className="pointer-events-none absolute top-[24%] left-1/2 h-[160%] w-[220%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
          style={{
            background: 'repeating-conic-gradient(from 0deg at 50% 50%, rgb(255 210 120 / 0.28) 0deg 3deg, transparent 3deg 12deg)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 45%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 45%)',
          }}
          initial={{ opacity: 0, rotate: -12 }}
          animate={{ opacity: [0, 0.9, 0.6], rotate: 12 }}
          transition={{ duration: PRELUDE_SECONDS, delay: 0.8, ease: 'easeOut' }}
        />

        {/* divine glow gathering on the blade */}
        <m.span
          className="pointer-events-none absolute top-[24%] left-1/2 h-[34%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
          style={{ background: 'radial-gradient(ellipse, rgb(255 236 180 / 0.85), rgb(255 180 60 / 0.35) 40%, transparent 70%)' }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 0.55, 0.9], scale: [0.4, 1.1, 0.95, 1.05] }}
          transition={{ duration: 2.6, delay: 1.2, times: [0, 0.35, 0.7, 1] }}
        />

        {/* a gleam sweeping down the Vel */}
        <m.span
          className="pointer-events-none absolute left-[38%] h-[10%] w-[24%] rounded-full mix-blend-screen"
          style={{ background: 'radial-gradient(ellipse, rgb(255 255 255 / 0.9), transparent 65%)' }}
          initial={{ top: '8%', opacity: 0 }}
          animate={{ top: ['8%', '40%'], opacity: [0, 1, 0] }}
          transition={{ duration: 1.3, delay: 2.2, ease: 'easeInOut' }}
        />
      </div>

      {/* embers rising */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {embers.map((e, i) => (
          <m.span
            key={i}
            className="absolute bottom-0 rounded-full bg-[#ffd77a]"
            style={{ left: `${e.left}%`, width: e.size, height: e.size, boxShadow: '0 0 8px 2px rgb(255 180 60 / 0.85)' }}
            initial={{ y: 0, x: 0, opacity: 0 }}
            animate={{ y: '-85vh', x: e.drift, opacity: [0, 1, 0] }}
            transition={{ duration: e.dur, delay: e.delay, ease: 'easeOut' }}
          />
        ))}
      </div>

      {/* cinema bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[6vh] bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[10vh] bg-gradient-to-t from-black to-transparent" />

      {/* golden flash into the gate scene */}
      <m.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,#fffdf4,#ffd77a_45%,#f29a2e_85%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.95] }}
        transition={{ duration: PRELUDE_SECONDS, times: [0, 0.85, 1] }}
      />
    </m.div>
  );
}
