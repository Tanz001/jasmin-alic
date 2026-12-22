import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { JAY_FACTS } from '../data/content';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MeetJay() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !portraitRef.current) return;
      gsap.fromTo(
        portraitRef.current,
        { yPercent: 4 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="jay"
      ref={sectionRef}
      className="on-light relative overflow-x-clip bg-paper pt-24 pb-20 text-ink md:pt-36 md:pb-24"
    >
      <div className="editorial-container relative z-[10]">
        <div className="relative grid grid-cols-12 items-end gap-[28px]">
          {/* Huge editorial "Jay" cropping behind cut-out portrait */}
          <div className="relative col-span-12 lg:col-span-6">
            <div
              aria-hidden="true"
              className="font-display pointer-events-none select-none font-extrabold tracking-[-0.06em] text-wash"
              style={{
                fontSize: 'clamp(7.5rem, 22vw, 20rem)',
                lineHeight: 0.78,
                marginLeft: '-0.06em',
              }}
            >
              Jay
            </div>

            {/* Cut-out portrait placeholder overlapping the bottom section edge */}
            <div
              ref={portraitRef}
              className="relative z-10 -mt-20 mb-[-6rem] aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] border border-ink/10 p-7 text-paper md:-mt-32 md:mb-[-7.5rem]"
              style={{
                backgroundImage:
                  'linear-gradient(155deg, #103A33 0%, #0B2723 48%, #06100E 100%)',
              }}
            >
              <div className="flex h-full flex-col justify-between">
                <span className="text-sm font-medium text-mint">Founder &amp; lead coach</span>
                <div>
                  <p className="font-display text-2xl font-semibold tracking-[-0.02em]">
                    Photo: Jay portrait
                  </p>
                  <p className="mt-1 text-sm text-white/65">
                    Jasmin (Jay) Alić · Bosnia and Herzegovina
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 mt-28 lg:col-span-6 lg:mt-0 lg:pb-8">
            <span
              data-thread-anchor="meet-jay"
              className="pointer-events-none mb-2 inline-block h-2 w-2 opacity-0"
              aria-hidden="true"
            />
            <h2 className="h2-editorial var-hover text-ink">Meet Jasmin Alić</h2>
            <ul className="mt-10 divide-y divide-[var(--rule-light)] border-y border-[var(--rule-light)]">
              {JAY_FACTS.map((fact) => (
                <li
                  key={fact}
                  className="py-5 text-[18px] leading-[1.55] font-medium text-ink/85 md:text-[20px]"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
