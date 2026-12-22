import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import TheThread from './components/TheThread';
import Toast from './components/Toast';
import Hero from './sections/Hero';
import ProofMarquee from './sections/ProofMarquee';
import ThePromise from './sections/ThePromise';
import SoundFamiliar from './sections/SoundFamiliar';
import WhatsInside from './sections/WhatsInside';
import MeetJay from './sections/MeetJay';
import TheTeam from './sections/TheTeam';
import MasterclassVault from './sections/MasterclassVault';
import IsItForYou from './sections/IsItForYou';
import WallOfWins from './sections/WallOfWins';
import Pricing from './sections/Pricing';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';
import Footer from './sections/Footer';
import { MOTION, prefersReducedMotion, setLenisInstance } from './lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: MOTION.lenisDuration,
      easing: MOTION.lenisEasing,
      smoothWheel: true,
    });
    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div id="page-root" className="relative min-h-screen overflow-x-clip bg-ink text-paper">
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <Navbar />
      <TheThread />

      <main>
        <Hero ready={heroReady} />
        <ProofMarquee />
        <ThePromise />
        <SoundFamiliar />
        <WhatsInside />
        <MeetJay />
        <TheTeam />
        <MasterclassVault />
        <IsItForYou />
        <WallOfWins />
        <Pricing onConceptAction={showToast} />
        <Faq />
        <FinalCta onConceptAction={showToast} />
      </main>

      <Footer />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
