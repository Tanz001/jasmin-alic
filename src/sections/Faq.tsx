import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/content';
import { MOTION, prefersReducedMotion } from '../lib/motion';

function AccordionRow({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.style.height = isOpen ? 'auto' : '0px';
      el.style.opacity = isOpen ? '1' : '0';
      return;
    }

    if (isOpen) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: 'auto',
          opacity: 1,
          duration: 0.5,
          ease: MOTION.easeAccordion,
          clearProps: 'height',
        },
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.42,
        ease: MOTION.easeAccordion,
      });
    }
  }, [isOpen]);

  return (
    <div className="border-b border-[var(--rule-light)]">
      <h3>
        <button
          type="button"
          id={`faq-btn-${id}`}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          onClick={onToggle}
          className="flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors hover:text-teal"
        >
          <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink md:text-3xl">
            {question}
          </span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-transform duration-300"
            style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
          >
            <Plus size={20} />
          </span>
        </button>
      </h3>
      <div
        ref={panelRef}
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        style={{ height: 0, opacity: 0, overflow: 'hidden' }}
      >
        <p className="max-w-[60ch] pb-7 text-[18px] leading-[1.6] text-muted">{answer}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faqs" className="on-light relative bg-paper py-24 text-ink md:py-36">
      <div className="editorial-container relative z-[10] grid grid-cols-12 gap-[28px]">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="h2-editorial var-hover text-ink">Questions, answered.</h2>
            <p className="mt-5 max-w-[34ch] text-[18px] leading-[1.6] text-muted">
              Straight answers before you decide whether to join the room.
            </p>
            <span
              data-thread-anchor="faq-stem"
              className="pointer-events-none mt-8 inline-block h-2 w-2 opacity-0"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="col-span-12 border-t border-[var(--rule-light)] lg:col-span-7">
          {FAQS.map((item, idx) => (
            <AccordionRow
              key={item.question}
              id={`q-${idx}`}
              question={item.question}
              answer={item.answer}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
