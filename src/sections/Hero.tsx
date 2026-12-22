import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from 'lucide-react';
import Globe from '../components/Globe';
import { MOTION, prefersReducedMotion, scrollToTarget } from '../lib/motion';

gsap.registerPlugin(useGSAP);

interface HeroProps {
  ready: boolean;
}

export default function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [founderCount, setFounderCount] = useState(1200);

  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReducedMotion()) {
        gsap.set('[data-hero-reveal], [data-hero-fade]', { clearProps: 'all', opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        '[data-hero-reveal]',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.0,
          stagger: 0.09,
          ease: MOTION.easeEntrance,
        },
      ).fromTo(
        '[data-hero-fade]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: MOTION.easeEntrance,
        },
        '-=0.58',
      );
    },
    { scope: sectionRef, dependencies: [ready] },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="grain-dark relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-ink pt-24 pb-10 text-paper"
    >
      {/* Signature WebGL Globe: right side on desktop, full-bleed behind text on mobile */}
      <div className="pointer-events-auto absolute inset-0 z-[2] opacity-55 lg:inset-y-0 lg:right-[-8%] lg:left-[40%] lg:opacity-100">
        <Globe onFounderCountChange={setFounderCount} />
        {/* Gentle radial scrim on mobile so copy stays crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_50%,rgba(6,16,14,0.82)_0%,rgba(6,16,14,0.42)_60%,rgba(6,16,14,0.65)_100%)] lg:hidden"
        />
      </div>

      {/* Main content */}
      <div className="editorial-container relative z-[10] my-auto grid grid-cols-12 gap-[28px] py-12 lg:py-16">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="h1-hero var-hover text-paper">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-reveal className="block">
                Build the brand
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-reveal className="block">
                your business
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-reveal className="block">
                deserves.
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-8 max-w-[54ch] text-[18px] leading-[1.6] text-[color:var(--on-dark)]"
          >
            Link Up is a coaching community for founders. Weekly live calls, 1:1 feedback and the
            person who coached some of LinkedIn&apos;s biggest voices.
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToTarget('#pricing')}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-mint px-7 text-[15px] font-semibold whitespace-nowrap text-ink transition-colors duration-200 hover:bg-mint-deep"
            >
              Join for a year, $1,199
            </button>
            <button
              type="button"
              onClick={() => scrollToTarget('#inside')}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/30 px-7 text-[15px] font-medium whitespace-nowrap text-paper transition-colors duration-200 hover:border-mint hover:text-mint"
            >
              See what&apos;s inside
            </button>
          </div>

          <p
            data-hero-fade
            className="mt-8 text-[15px] font-medium text-white/70 tabular-nums"
          >
            Founders linked up so far:{' '}
            <span className="text-mint">{founderCount.toLocaleString('en-US')}+</span>
          </p>
        </div>
      </div>

      {/* Bottom edge: scroll hint with thread start anchor */}
      <div className="editorial-container relative z-[10] flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => scrollToTarget('#promise')}
          className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-[14px] font-medium text-white/70 transition-colors hover:text-mint"
        >
          <span
            data-thread-anchor="hero-start"
            className="inline-block h-2 w-2 rounded-full bg-mint"
            aria-hidden="true"
          />
          <span>Follow the thread</span>
          <ArrowDownRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </button>
      </div>
    </section>
  );
}
