import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { DoorOpen, SkipForward } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useMusic } from "../context/MusicContext";
import { invitation } from "../config/invitation";
import { playEffect } from "../hooks/useAudio";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PRELUDE_SECONDS, VelPrelude } from "./VelPrelude";

type Phase = "closed" | "opening" | "entering";

interface Props {
  /** called when the gates start opening, so the site can mount behind them */
  onOpenStart: () => void;
  /** called when the intro has fully finished */
  onDone: () => void;
}

const SMOOTH = [0.22, 1, 0.36, 1] as const;
const GATE = [0.7, 0, 0.2, 1] as const;

/* Embers drifting up through the night air. */
function Embers() {
  const embers = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i * 37 + 5) % 100,
        size: 2 + (i % 4),
        dur: 7 + ((i * 13) % 9),
        delay: -((i * 1.7) % 12),
        drift: ((i % 7) - 3) * 14,
      })),
    [],
  );
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {embers.map((e, i) => (
        <m.span
          key={i}
          className="absolute bottom-[-10px] rounded-full bg-[#ffd77a]"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            boxShadow: "0 0 8px 2px rgb(255 190 80 / 0.8)",
          }}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{ y: "-110vh", x: e.drift, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: e.dur,
            delay: e.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

/* Marigold and jasmine petals bursting out as the gates part. */
function PetalBurst() {
  const petals = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI * 2 + (i % 3) * 0.2;
        const dist = 180 + ((i * 37) % 260);
        return {
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist * 0.8 - 40,
          r: ((i * 53) % 540) - 270,
          c: ["#f7931e", "#ffc928", "#fffdf4", "#f4a52a", "#ffd23f"][i % 5],
          s: 8 + (i % 4) * 2,
          d: (i % 6) * 0.04,
        };
      }),
    [],
  );
  return (
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 z-30"
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <m.span
          key={i}
          className="absolute block rounded-[60%_0_60%_0]"
          style={{
            width: p.s,
            height: p.s * 1.4,
            background: p.c,
            boxShadow: "0 1px 3px rgb(0 0 0 / 0.25)",
          }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.4 }}
          animate={{
            x: p.x,
            y: [0, p.y, p.y + 160],
            opacity: [0, 1, 0],
            rotate: p.r,
            scale: 1,
          }}
          transition={{ duration: 2.4, delay: 0.25 + p.d, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

/**
 * The whole opening picture. It is drawn twice, once inside each gate,
 * so that when the gates swing open the picture itself splits apart.
 */
function Scene({ copy }: { copy: "left" | "right" }) {
  const { t } = useLanguage();
  const { lampsNight, garlands } = invitation.decor;
  const board = invitation.images.nameboard;
  return (
    <div
      className="absolute inset-y-0 w-[100vw] overflow-hidden bg-night"
      style={copy === "left" ? { left: 0 } : { right: 0 }}
      aria-hidden={copy === "right" || undefined}
    >
      {/* real temple lamps, slow camera push-in */}
      <m.img
        src={lampsNight.src}
        srcSet={`${lampsNight.srcSmall} 760w, ${lampsNight.src} 1600w`}
        sizes="100vw"
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.25, opacity: 0 }}
        animate={{ scale: 1.04, opacity: 0.85 }}
        transition={{
          duration: 14,
          ease: "easeOut",
          opacity: { duration: 2.2 },
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_46%,rgb(17_17_16/0.25),rgb(17_17_16/0.88)_80%)]" />

      {/* real marigold & jasmine garlands hanging from the top */}
      <m.img
        src={garlands.srcSmall}
        srcSet={`${garlands.srcSmall} 760w, ${garlands.src} 1600w`}
        sizes="100vw"
        alt=""
        decoding="async"
        className="absolute inset-x-0 top-0 h-[34vh] w-full object-cover object-top sm:h-[30vh]"
        style={{
          maskImage: "linear-gradient(180deg, black 45%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, black 45%, transparent)",
        }}
        initial={{ y: "-30%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2.4, delay: 0.3, ease: SMOOTH }}
      />

      {/* titles and the family's own nameboard */}
      <div className="absolute inset-x-0 top-[25vh] flex flex-col items-center px-5 text-center sm:top-[24vh]">
        <m.p
          lang="ta"
          className="font-tamil text-base font-semibold text-turmeric drop-shadow-[0_0_14px_rgb(255_200_80/0.8)] sm:text-2xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8 }}
        >
          {invitation.divineBlessing.ta}
        </m.p>
        <m.h1
          className="zari-text mt-2 font-display text-[2rem] leading-tight font-semibold drop-shadow-[0_2px_20px_rgb(255_180_60/0.45)] sm:text-6xl [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-[1.55rem] [:lang(ta)_&]:sm:text-5xl"
          initial={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.2, delay: 1.1, ease: SMOOTH }}
        >
          {t.intro.title}
        </m.h1>

        <m.div
          className="relative mt-6 w-[min(92vw,620px)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 1.8, ease: SMOOTH }}
        >
          <span
            className="absolute -inset-[14%] animate-breathe rounded-[45%] motion-reduce:animate-none"
            style={{
              background:
                "radial-gradient(ellipse, rgb(255 180 60 / 0.4), transparent 65%)",
            }}
          />
          <img
            src={board.src}
            srcSet={`${board.srcSmall} 640w, ${board.src} 1400w`}
            sizes="(min-width: 640px) 620px, 92vw"
            width={board.width}
            height={board.height}
            alt={
              copy === "left"
                ? `${invitation.houseName.en} · ${invitation.divineBlessing.en}`
                : ""
            }
            className="relative block h-auto w-full mix-blend-screen"
          />
          {/* a sweep of light across the board */}
          <m.span
            className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
            initial={{ left: "-30%" }}
            animate={{ left: "110%" }}
            transition={{
              duration: 2.4,
              delay: 3.6,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: "easeInOut",
            }}
          />
        </m.div>

        <m.p
          className="mt-6 max-w-md font-display text-base text-jasmine/90 italic sm:text-xl [:lang(ta)_&]:font-tamil [:lang(ta)_&]:text-sm [:lang(ta)_&]:not-italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 2.6 }}
        >
          {t.intro.tagline}
        </m.p>
      </div>

      <Embers />
    </div>
  );
}

export function DoorIntro({ onOpenStart, onDone }: Props) {
  const { t, lang } = useLanguage();
  const music = useMusic();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const [visible, setVisible] = useState(true);
  /* the golden Vel prelude plays first, then the gate scene */
  const [prelude, setPrelude] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const pt = window.setTimeout(() => setPrelude(false), PRELUDE_SECONDS * 1000);
    return () => {
      window.clearTimeout(pt);
      document.body.style.overflow = prev;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const finish = () => {
    setVisible(false);
    document.body.style.overflow = "";
  };

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    playEffect(invitation.audio.doorOpen, 0.6);
    void music.play(); // explicit tap, so music may start
    onOpenStart();
    if (reduce) {
      timers.current.push(window.setTimeout(finish, 300));
      return;
    }
    timers.current.push(window.setTimeout(() => setPhase("entering"), 1500));
    timers.current.push(window.setTimeout(finish, 2600));
  };

  const skip = () => {
    onOpenStart();
    finish();
  };

  const opened = phase !== "closed";
  const gate = (side: "left" | "right"): CSSProperties => ({
    transformOrigin: side === "left" ? "left center" : "right center",
    backfaceVisibility: "hidden",
  });

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <m.section
          key="door-intro"
          aria-label={invitation.houseName[lang]}
          className="fixed inset-0 z-50 overflow-hidden text-jasmine"
          style={{ perspective: 1800 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.6 }}
        >
          {/* light pouring out from inside the new home */}
          <m.div
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: opened ? [0, 1, 0] : 0 }}
            transition={{ duration: 2.2, times: [0, 0.35, 1] }}
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgb(255 255 255 / 0.95), rgb(255 222 140 / 0.6) 40%, transparent 75%)",
            }}
          />

          <AnimatePresence>
            {prelude && (
              <VelPrelude key="vel" onSkip={() => setPrelude(false)} />
            )}
          </AnimatePresence>

          {!prelude && (
            <>
              {/* the two gates: each holds half of the picture */}
              {(["left", "right"] as const).map((side) => (
                <m.div
                  key={side}
                  className={`absolute inset-y-0 w-1/2 overflow-hidden ${side === "left" ? "left-0" : "right-0"}`}
                  style={gate(side)}
                  animate={
                    opened && !reduce
                      ? {
                          rotateY: side === "left" ? -100 : 100,
                          opacity: [1, 1, 0],
                        }
                      : { rotateY: 0 }
                  }
                  transition={{
                    duration: 1.9,
                    ease: GATE,
                    opacity: { duration: 1.9, times: [0, 0.75, 1] },
                  }}
                >
                  <Scene copy={side} />
                  {/* depth: the inner edge catches the light, the outer edge falls into shadow */}
                  <span
                    className={`absolute inset-y-0 w-24 ${side === "left" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"} from-black/55 to-transparent`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute inset-y-0 w-[2px] ${side === "left" ? "right-0" : "left-0"} bg-gradient-to-b from-transparent via-[#ffe6a8] to-transparent`}
                    aria-hidden="true"
                  />
                </m.div>
              ))}

              {/* light leaking through the seam between the gates */}
              <m.span
                className="pointer-events-none absolute inset-y-[8%] left-1/2 z-10 w-[2px] -translate-x-1/2 rounded-full bg-white"
                style={{
                  boxShadow:
                    "0 0 16px 5px rgb(255 230 160 / 0.85), 0 0 70px 24px rgb(247 179 43 / 0.35)",
                }}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={
                  opened
                    ? { opacity: 0 }
                    : { opacity: [0.25, 0.6, 0.25], scaleY: 1 }
                }
                transition={
                  opened
                    ? { duration: 0.3 }
                    : {
                        duration: 3,
                        repeat: Infinity,
                        scaleY: { duration: 2, delay: 1 },
                      }
                }
              />

              {opened && !reduce && <PetalBurst />}

              {/* cinematic letterbox */}
              {(["top-0", "bottom-0"] as const).map((pos) => (
                <m.div
                  key={pos}
                  className={`absolute inset-x-0 ${pos} z-40 bg-black`}
                  initial={{ height: "16vh" }}
                  animate={{ height: opened ? "0vh" : "4.5vh" }}
                  transition={{
                    duration: opened ? 0.9 : 2.6,
                    ease: SMOOTH,
                    delay: opened ? 0 : 0.4,
                  }}
                />
              ))}
            </>
          )}

          {/* controls */}
          <m.div
            className="pointer-events-none relative z-50 flex h-full flex-col items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="pointer-events-auto flex w-full items-center justify-between">
              <LanguageSwitcher dark />
              <button
                type="button"
                onClick={skip}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-4 text-sm font-medium text-jasmine backdrop-blur transition hover:bg-white/15"
              >
                {t.intro.skip}
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1" />

            {!prelude && (
              <div className="pointer-events-auto flex flex-col items-center gap-2 text-center">
                <m.button
                  type="button"
                  onClick={open}
                  disabled={opened}
                  className="btn relative px-8 text-base font-semibold text-charcoal"
                  style={{
                    background:
                      "linear-gradient(135deg, #fff3c4 0%, #ffd77a 30%, #f7b32b 65%, #f29a2e 100%)",
                    boxShadow:
                      "0 0 40px rgb(247 179 43 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.7)",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span
                    className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-marigold"
                    aria-hidden="true"
                  />
                  <DoorOpen className="h-5 w-5" aria-hidden="true" />
                  {t.intro.open}
                </m.button>
                <m.p
                  className="text-[0.72rem] text-jasmine/65"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.4 }}
                >
                  ♪ {t.intro.musicHint}
                </m.p>
              </div>
            )}
          </m.div>
        </m.section>
      )}
    </AnimatePresence>
  );
}
