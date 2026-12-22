import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';
import { Play, X } from 'lucide-react';
import { PROMISE_STATEMENT } from '../data/content';
import { prefersReducedMotion, splitWords } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export default function ThePromise() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const videoTileRef = useRef<HTMLButtonElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  const words = splitWords(PROMISE_STATEMENT);

  useGSAP(
    () => {
      const wordEls = statementRef.current?.querySelectorAll('[data-promise-word]');
      if (!wordEls || wordEls.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(wordEls, { color: '#06100E' });
        return;
      }

      gsap.fromTo(
        wordEls,
        { color: '#C9D6D2' },
        {
          color: '#06100E',
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 80%',
            end: 'bottom 42%',
            scrub: 0.4,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  const openVideo = () => {
    const tile = videoTileRef.current;
    if (!tile || prefersReducedMotion()) {
      setExpanded(true);
      return;
    }
    const state = Flip.getState(tile);
    setExpanded(true);
    requestAnimationFrame(() => {
      if (modalBoxRef.current) {
        Flip.from(state, {
          targets: modalBoxRef.current,
          duration: 0.65,
          ease: 'power3.inOut',
          absolute: true,
        });
      }
    });
  };

  const closeVideo = () => {
    const modal = modalBoxRef.current;
    if (!modal || prefersReducedMotion()) {
      setExpanded(false);
      return;
    }
    gsap.to(modal, {
      scale: 0.94,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => setExpanded(false),
    });
  };

  useEffect(() => {
    if (!expanded) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideo();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  return (
    <section
      id="promise"
      ref={sectionRef}
      className="on-light relative bg-paper py-24 text-ink md:py-36"
    >
      <div className="editorial-container relative z-[10] grid grid-cols-12 gap-[28px]">
        <div className="relative col-span-12 lg:col-span-11">
          <span
            data-thread-anchor="promise-loop"
            className="pointer-events-none absolute -top-6 right-[14%] h-2 w-2 opacity-0"
            aria-hidden="true"
          />
          <p
            ref={statementRef}
            className="font-display text-left font-semibold tracking-[-0.032em] text-[#C9D6D2]"
            style={{
              fontSize: 'clamp(2.1rem, 4.1vw, 4.25rem)',
              lineHeight: 1.08,
            }}
          >
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} data-promise-word className="inline">
                {word}{' '}
              </span>
            ))}
          </p>
        </div>

        <div className="col-span-12 mt-14 md:mt-20">
          <button
            ref={videoTileRef}
            type="button"
            data-cursor="play"
            onClick={openVideo}
            aria-label="Play Link Up community overview video (concept placeholder)"
            className="group relative flex aspect-video w-full cursor-pointer items-end justify-between overflow-hidden rounded-[28px] bg-ink p-8 text-left transition-transform duration-500 ease-out md:p-12"
            style={{
              backgroundImage:
                'radial-gradient(circle at 76% 24%, rgba(150,238,218,0.22) 0%, rgba(11,39,35,0.68) 42%, rgba(6,16,14,1) 100%)',
            }}
          >
            <div className="relative z-10 flex flex-col gap-2">
              <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-paper md:text-4xl">
                Photo: Community session reel
              </span>
              <span className="text-[15px] text-white/70">
                16:9 preview · Concept demo video slot
              </span>
            </div>

            <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:scale-105 md:h-20 md:w-20">
              <Play size={24} className="translate-x-0.5 fill-ink" />
            </div>
          </button>
        </div>
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Community session video preview"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/92 p-4 md:p-10"
          onClick={closeVideo}
        >
          <div
            ref={modalBoxRef}
            onClick={(e) => e.stopPropagation()}
            className="relative flex aspect-video w-full max-w-6xl flex-col justify-between overflow-hidden rounded-[28px] border border-mint/20 p-8 text-paper md:p-12"
            style={{
              backgroundImage:
                'radial-gradient(circle at 72% 28%, rgba(150,238,218,0.25) 0%, rgba(11,39,35,0.8) 45%, rgba(6,16,14,1) 100%)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-mint">Concept demo</span>
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close video preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-paper transition-colors hover:border-mint hover:text-mint"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-w-xl">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">
                Photo: Link Up live coaching replay
              </h3>
              <p className="mt-4 text-[17px] text-white/75">
                Full video playback is omitted in this unofficial concept build. Press Escape or
                click outside to return.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
