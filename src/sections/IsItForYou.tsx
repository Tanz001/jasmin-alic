import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check, Minus } from 'lucide-react';
import { FOR_YOU_JOIN, FOR_YOU_SKIP } from '../data/content';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function IsItForYou() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (!leftRef.current || !rightRef.current) return;

      gsap.fromTo(
        leftRef.current,
        { x: -38, opacity: 0.8 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'center 55%',
            scrub: 0.4,
          },
        },
      );

      gsap.fromTo(
        rightRef.current,
        { x: 38, opacity: 0.8 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'center 55%',
            scrub: 0.4,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="for-you"
      ref={sectionRef}
      className="on-light relative overflow-x-clip bg-paper py-24 text-ink md:py-36"
    >
      <div className="editorial-container relative z-[10]">
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <h2 className="h2-editorial var-hover text-ink">Is it for you?</h2>
          <span
            data-thread-anchor="for-you-split"
            className="pointer-events-none h-2 w-2 opacity-0"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-12 items-stretch gap-[28px]">
          {/* Left: Ink panel */}
          <div
            ref={leftRef}
            className="grain-dark col-span-12 flex flex-col justify-between rounded-[28px] bg-ink p-9 text-paper md:p-12 lg:col-span-6"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-mint md:text-4xl">
                Join if you will
              </h3>
              <ul className="mt-8 divide-y divide-[var(--rule-dark)] border-t border-[var(--rule-dark)]">
                {FOR_YOU_JOIN.map((item) => (
                  <li key={item} className="flex items-center gap-4 py-5 text-[19px] font-medium">
                    <Check size={20} className="shrink-0 text-mint" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Wash panel */}
          <div
            ref={rightRef}
            className="col-span-12 flex flex-col justify-between rounded-[28px] border border-[var(--rule-light)] bg-wash p-9 text-ink md:p-12 lg:col-span-6"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                Skip it if you want
              </h3>
              <ul className="mt-8 divide-y divide-[var(--rule-light)] border-t border-[var(--rule-light)]">
                {FOR_YOU_SKIP.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 py-5 text-[19px] font-medium text-muted"
                  >
                    <Minus size={20} className="shrink-0 text-muted" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
