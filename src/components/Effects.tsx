import { useEffect, useRef } from 'react';
import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** A thin gold bar along the top that fills as the guest scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <m.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-turmeric via-zari to-saffron shadow-[0_0_10px_rgb(247_179_43/0.8)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/** Golden sparkles that follow a finger or the mouse. Canvas-based, so it stays light. */
export function SparkleTrail() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    type P = { x: number; y: number; vx: number; vy: number; life: number; size: number; hue: number };
    const ps: P[] = [];
    let raf = 0;
    let running = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const spawn = (x: number, y: number, n: number) => {
      for (let i = 0; i < n; i++) {
        ps.push({ x, y, vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.4 - 0.2, life: 1, size: 1 + Math.random() * 2.4, hue: 38 + Math.random() * 14 });
      }
      if (ps.length > 160) ps.splice(0, ps.length - 160);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.life -= 0.022;
        if (p.life <= 0) {
          ps.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = `hsl(${p.hue} 95% 65%)`;
        ctx.shadowColor = `hsl(${p.hue} 100% 60%)`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        // four-point star
        const s = p.size * (1 + (1 - p.life));
        ctx.moveTo(p.x, p.y - s * 2);
        ctx.lineTo(p.x + s * 0.5, p.y - s * 0.5);
        ctx.lineTo(p.x + s * 2, p.y);
        ctx.lineTo(p.x + s * 0.5, p.y + s * 0.5);
        ctx.lineTo(p.x, p.y + s * 2);
        ctx.lineTo(p.x - s * 0.5, p.y + s * 0.5);
        ctx.lineTo(p.x - s * 2, p.y);
        ctx.lineTo(p.x - s * 0.5, p.y - s * 0.5);
        ctx.fill();
      }
      if (ps.length) raf = requestAnimationFrame(tick);
      else running = false;
    };
    let last = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 24) return;
      last = now;
      spawn(e.clientX, e.clientY, e.pointerType === 'mouse' ? 2 : 3);
    };
    const onDown = (e: PointerEvent) => spawn(e.clientX, e.clientY, 14);
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown, { passive: true });
    addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onDown);
      removeEventListener('resize', resize);
    };
  }, [reduce]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[70] h-full w-full" aria-hidden="true" />;
}
