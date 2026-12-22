import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MASTERCLASSES } from '../data/content';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MasterclassVault() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      if (!isDesktop || prefersReducedMotion()) return;
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const panels = Array.from(track.querySelectorAll<HTMLElement>('[data-vault-panel]'));

      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${Math.max(getScrollDist(), 600)}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(
              MASTERCLASSES.length,
              Math.max(1, Math.round(p * (MASTERCLASSES.length - 1)) + 1),
            );
            setActiveIndex(idx);

            const centerX = window.innerWidth / 2;
            panels.forEach((panel) => {
              const r = panel.getBoundingClientRect();
              const pc = r.left + r.width / 2;
              const dist = Math.abs(pc - centerX);
              const norm = Math.min(1, dist / (window.innerWidth * 0.55));
              const scale = 1 - norm * 0.06; // 0.94 to 1
              panel.style.transform = `scale(${scale.toFixed(3)})`;
            });
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: wrapperRef, dependencies: [isDesktop] },
  );

  // Mobile native scroll index updater
  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const approx = Math.round(
      (el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * (MASTERCLASSES.length - 1),
    );
    setActiveIndex(Math.min(MASTERCLASSES.length, Math.max(1, approx + 1)));
  };

  return (
    <section
      id="vault"
      ref={wrapperRef}
      className="grain-dark relative overflow-hidden py-24 text-paper lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between lg:py-16"
      style={{
        backgroundImage: 'linear-gradient(180deg, #06100E 0%, #081C19 52%, #0B2723 100%)',
      }}
    >
      <div className="editorial-container relative z-[10] mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-0">
        <div>
          <h2 className="h2-editorial var-hover text-paper">Masterclass vault</h2>
        </div>
        <span
          data-thread-anchor="vault-mid"
          className="pointer-events-none h-2 w-2 opacity-0"
          aria-hidden="true"
        />
        <p className="max-w-[38ch] text-[17px] text-[color:var(--on-dark)]">
          Recorded deep dives and guest workshops ready whenever you need them.
        </p>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        onScroll={!isDesktop ? handleMobileScroll : undefined}
        className="no-scrollbar relative z-[10] flex gap-7 overflow-x-auto px-6 pb-4 lg:overflow-visible lg:px-[10vw] lg:py-8"
        style={{ scrollSnapType: isDesktop ? 'none' : 'x mandatory' }}
      >
        {MASTERCLASSES.map((item) => (
          <article
            key={item.title}
            data-vault-panel
            className="flex w-[80vw] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-mint/15 p-8 transition-transform duration-150 sm:w-[340px] lg:w-[380px] xl:w-[410px]"
            style={{
              aspectRatio: '4 / 5',
              backgroundImage: item.gradient,
              scrollSnapAlign: 'start',
              willChange: 'transform',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-mint">{item.photoLabel}</span>
            </div>

            <div>
              <h3 className="font-display text-2xl leading-[1.08] font-semibold tracking-[-0.025em] text-paper md:text-3xl">
                {item.title}
              </h3>
              {item.guest && (
                <p className="mt-3 text-[16px] font-medium text-mint">{item.guest}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Live counter */}
      <div className="editorial-container relative z-[10] mt-6 flex items-center justify-between lg:mt-0">
        <p className="text-[15px] font-medium text-white/75 tabular-nums">
          <span className="text-mint">{activeIndex}</span> of {MASTERCLASSES.length}
        </p>
        <p className="text-sm text-white/55 lg:hidden">Swipe to explore</p>
      </div>
    </section>
  );
}
