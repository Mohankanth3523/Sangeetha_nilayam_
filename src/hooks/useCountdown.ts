import { useEffect, useState } from 'react';

export type CountdownPhase = 'upcoming' | 'begun' | 'today' | 'completed';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: CountdownPhase;
}

interface Options {
  /** ISO timestamp with offset, e.g. 2027-01-20T00:00:00+05:30 */
  target: string;
  celebrationStart: string;
  celebrationEnd: string;
}

/** Pure calculation — exported so it can be unit-checked. */
export function computeCountdown(now: number, { target, celebrationStart, celebrationEnd }: Options): CountdownState {
  const t = Date.parse(target);
  const start = Date.parse(celebrationStart);
  const end = Date.parse(celebrationEnd);

  let phase: CountdownPhase = 'upcoming';
  if (now >= end) phase = 'completed';
  else if (now >= t) phase = 'today';
  else if (now >= start) phase = 'begun';

  const diff = Math.max(0, t - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    phase,
  };
}

/** Live countdown that ticks once a second, aligned to the clock. */
export function useCountdown(options: Options): CountdownState {
  const [state, setState] = useState(() => computeCountdown(Date.now(), options));

  useEffect(() => {
    let timer: number;
    const tick = () => {
      setState(computeCountdown(Date.now(), options));
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.target, options.celebrationStart, options.celebrationEnd]);

  return state;
}
