import { Loader2, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { useLanguage } from '../context/LanguageContext';

/** Floating music control, always reachable with a thumb on mobile. */
export function MusicPlayer() {
  const { status, muted, toggle, toggleMute } = useMusic();
  const { t } = useLanguage();
  const playing = status === 'playing';
  const label = status === 'error' ? t.music.unavailable : playing ? t.music.pause : t.music.play;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {playing && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? t.music.unmute : t.music.mute}
          aria-pressed={muted}
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-charcoal shadow-soft transition hover:bg-warm-white"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        title={label}
        aria-pressed={playing}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-yellow-soft via-orange-soft to-gold text-charcoal shadow-soft transition hover:scale-105"
      >
        {playing && <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-gold" aria-hidden="true" />}
        {status === 'loading' ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : status === 'error' ? (
          <Music2 className="h-6 w-6 opacity-50" />
        ) : playing ? (
          <Pause className="h-6 w-6" />
        ) : (
          <Play className="ml-0.5 h-6 w-6" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'playing' ? t.music.nowPlaying : status === 'loading' ? t.music.loading : status === 'error' ? t.music.unavailable : ''}
      </span>
    </div>
  );
}
