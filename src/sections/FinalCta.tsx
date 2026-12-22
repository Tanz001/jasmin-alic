import { useRef } from 'react';
import gsap from 'gsap';
import { MOTION, prefersReducedMotion } from '../lib/motion';

interface FinalCtaProps {
  onConceptAction: (message: string) => void;
}

export default function FinalCta({ onConceptAction }: FinalCtaProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion() || !btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const maxPull = 10;
    const x = Math.max(-maxPull, Math.min(maxPull, dx * 0.22));
    const y = Math.max(-maxPull, Math.min(maxPull, dy * 0.28));
    gsap.to(btnRef.current, { x, y, duration: 0.25, ease: 'power2.out' });
  };

  const onLeave = () => {
    if (prefersReducedMotion() || !btnRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.75, ease: MOTION.easeElastic });
  };

  return (
    <section
      id="join"
      className="on-light grain-ink relative flex min-h-[92svh] flex-col items-start justify-center bg-mint py-24 text-ink md:py-32"
    >
      <div className="editorial-container relative z-[10] flex flex-col items-start gap-12">
        <h2
          className="font-display var-hover max-w-[14ch] text-left font-bold tracking-[-0.04em] text-ink"
          style={{
            fontSize: 'clamp(3.1rem, 7.6vw, 7.8rem)',
            lineHeight: 0.94,
          }}
        >
          Your next year could look different.
        </h2>

        <div className="relative inline-flex items-center">
          <span
            data-thread-anchor="final-cta-button"
            className="pointer-events-none absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 opacity-0"
            aria-hidden="true"
          />
          <button
            ref={btnRef}
            type="button"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            onClick={() =>
              onConceptAction(
                'Concept demo: "Become a member, $1,199/year" clicked. No payment is processed.',
              )
            }
            className="inline-flex min-h-[64px] cursor-pointer items-center justify-center rounded-full bg-ink px-9 text-[17px] font-semibold text-paper transition-colors duration-200 hover:bg-teal md:px-11 md:text-[18px]"
            style={{ willChange: 'transform' }}
          >
            Become a member, $1,199/year
          </button>
        </div>
      </div>
    </section>
  );
}
