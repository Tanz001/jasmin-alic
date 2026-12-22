import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MOTION, prefersReducedMotion } from '../lib/motion';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'linkup_concept_preloader_seen';

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
    if (alreadySeen || prefersReducedMotion()) {
      setHidden(true);
      onComplete();
      return;
    }

    sessionStorage.setItem(SESSION_KEY, '1');

    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onComplete();
      },
    });

    tl.fromTo(
      lineRef.current,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.45, ease: 'power3.inOut' },
    )
      .fromTo(
        wordRef.current,
        { scale: 0.86, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: MOTION.easeEntrance },
        '-=0.12',
      )
      .call(() => onComplete())
      .to(overlayRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.88,
        ease: MOTION.easeWipe,
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-ink"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div
          ref={wordRef}
          className="font-display text-5xl font-bold tracking-[-0.04em] text-paper md:text-7xl"
        >
          Link Up
        </div>
        <div className="h-[2px] w-48 overflow-hidden bg-white/10">
          <div ref={lineRef} className="h-full w-full bg-mint" />
        </div>
      </div>
    </div>
  );
}
