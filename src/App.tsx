import { useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { MusicProvider } from './context/MusicContext';
import { DoorIntro } from './components/DoorIntro';
import { Header } from './components/Header';
import { MusicPlayer } from './components/MusicPlayer';
import { Countdown } from './components/Countdown';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { DivineBlessings } from './sections/DivineBlessings';
import { FamilyBlessings } from './sections/FamilyBlessings';
import { HouseIntroduction } from './sections/HouseIntroduction';
import { Invitation } from './sections/Invitation';
import { CelebrationSchedule } from './sections/CelebrationSchedule';
import { FinalWelcome } from './sections/FinalWelcome';
import { FestiveBanner } from './sections/FestiveBanner';
import { ScrollProgress, SparkleTrail } from './components/Effects';
import { ParentsBlessing } from './sections/ParentsBlessing';
import { BestWishes } from './sections/BestWishes';
import { ZariBand } from './components/Luxury';

export default function App() {
  // 'intro'  → only the closed door is rendered
  // 'site'   → the invitation mounts behind the opening doors
  const [stage, setStage] = useState<'intro' | 'site'>('intro');
  const [introDone, setIntroDone] = useState(false);

  return (
    <LanguageProvider>
      <MusicProvider>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <SparkleTrail />
            {!introDone && <DoorIntro onOpenStart={() => setStage('site')} onDone={() => setIntroDone(true)} />}

            {stage === 'site' && (
              <>
                <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-full focus:bg-warm-white focus:px-4 focus:py-2">
                  Skip to content
                </a>
                <Header />
                <main id="main">
                  <div id="top" />
                  <DivineBlessings />
                  <ZariBand />
                  <ParentsBlessing />
                  <ZariBand />
                  <FamilyBlessings />
                  <ZariBand />
                  <HouseIntroduction />
                  <FestiveBanner />
                  <Invitation />
                  <ZariBand />
                  <CelebrationSchedule />
                  <Countdown />
                  <BestWishes />
                  <ZariBand />
                  <LocationSection />
                  <FinalWelcome />
                </main>
                <ZariBand />
                <Footer />
                {introDone && <MusicPlayer />}
                <ScrollProgress />
              </>
            )}
          </MotionConfig>
        </LazyMotion>
      </MusicProvider>
    </LanguageProvider>
  );
}
