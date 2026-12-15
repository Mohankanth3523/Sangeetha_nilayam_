import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

const POSITION_KEY = 'sn-music-position';
const MUTED_KEY = 'sn-music-muted';

/**
 * Looping background-music controller built on a single HTMLAudioElement.
 * - Never autoplays: playback starts only from play(), which must be
 *   called from a user gesture (tap / click).
 * - The element is created once and lives for the whole visit, so the
 *   music never restarts when scrolling between sections.
 * - The playback position and mute choice are remembered for the session,
 *   so a reload resumes the melody where it left off.
 */
export function useAudio(src: string, volume = 0.5) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<AudioStatus>('idle');
  const [muted, setMuted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(MUTED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio();
    audio.src = src;
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = volume;
    audio.muted = muted;
    audio.addEventListener(
      'loadedmetadata',
      () => {
        try {
          const saved = Number(sessionStorage.getItem(POSITION_KEY));
          if (saved > 0 && saved < audio.duration) audio.currentTime = saved;
        } catch {
          /* ignore */
        }
      },
      { once: true },
    );
    audio.addEventListener('playing', () => setStatus('playing'));
    audio.addEventListener('pause', () => setStatus((s) => (s === 'error' ? s : 'paused')));
    audio.addEventListener('waiting', () => setStatus('loading'));
    audio.addEventListener('error', () => setStatus('error'));
    audioRef.current = audio;
    return audio;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, volume]);

  const play = useCallback(async () => {
    const audio = ensureAudio();
    if (status === 'error') audio.load(); // allow a retry after a network hiccup
    setStatus('loading');
    try {
      // gentle fade-in
      audio.volume = 0;
      await audio.play();
      const start = performance.now();
      const fade = (now: number) => {
        const p = Math.min(1, (now - start) / 1500);
        audio.volume = volume * p;
        if (p < 1 && !audio.paused) requestAnimationFrame(fade);
      };
      requestAnimationFrame(fade);
    } catch (err) {
      // NotAllowedError = browser blocked it; anything else = file problem
      setStatus((err as DOMException)?.name === 'NotAllowedError' ? 'paused' : 'error');
    }
  }, [ensureAudio, status, volume]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    if (status === 'playing' || status === 'loading') pause();
    else void play();
  }, [status, play, pause]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (audioRef.current) audioRef.current.muted = next;
      try {
        sessionStorage.setItem(MUTED_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // remember the position and pause politely when the tab is hidden
  useEffect(() => {
    const save = () => {
      const a = audioRef.current;
      if (!a) return;
      try {
        sessionStorage.setItem(POSITION_KEY, String(a.currentTime));
      } catch {
        /* ignore */
      }
    };
    const id = window.setInterval(save, 3000);
    window.addEventListener('pagehide', save);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('pagehide', save);
    };
  }, []);

  useEffect(() => () => audioRef.current?.pause(), []);

  return { status, muted, play, pause, toggle, toggleMute, isPlaying: status === 'playing' };
}

/** Plays a short one-shot sound effect; silently ignores failures. */
export function playEffect(src: string, volume = 0.6) {
  try {
    const a = new Audio(src);
    a.volume = volume;
    void a.play().catch(() => undefined);
  } catch {
    /* ignore */
  }
}
