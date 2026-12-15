import { createContext, useContext, type ReactNode } from 'react';
import { useAudio } from '../hooks/useAudio';
import { invitation } from '../config/invitation';

type MusicValue = ReturnType<typeof useAudio>;
const MusicContext = createContext<MusicValue | null>(null);

/** One music player for the whole site, so it never restarts between sections. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const music = useAudio(invitation.audio.backgroundMusic, invitation.audio.volume);
  return <MusicContext.Provider value={music}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>');
  return ctx;
}
