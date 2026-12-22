import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';
import { PRICING_INCLUDED, PRICING_PLANS } from '../data/content';
import { MOTION, prefersReducedMotion } from '../lib/motion';

interface PricingProps {
  onConceptAction: (message: string) => void;
}

export default function Pricing({ onConceptAction }: PricingProps) {
  const [planKey, setPlanKey] = useState<'yearly' | 'lifetime'>('yearly');
  const [displayPrice, setDisplayPrice] = useState(PRICING_PLANS.yearly.price);
  const priceObjRef = useRef({ value: PRICING_PLANS.yearly.price });
  const ctaRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const plan = PRICING_PLANS[planKey];

  const switchPlan = (nextKey: 'yearly' | 'lifetime') => {
    if (nextKey === planKey) return;
    setPlanKey(nextKey);
    const targetPrice = PRICING_PLANS[nextKey].price;

    if (prefersReducedMotion()) {
      priceObjRef.current.value = targetPrice;
      setDisplayPrice(targetPrice);
      return;
    }

    gsap.killTweensOf(priceObjRef.current);
    gsap.to(priceObjRef.current, {
      value: targetPrice,
      duration: 0.6,
      ease: MOTION.easeDigit,
      onUpdate: () => {
        setDisplayPrice(Math.round(priceObjRef.current.value));
      },
    });

    if (listRef.current) {
      const checks = listRef.current.querySelectorAll('[data-plan-check]');
      gsap.fromTo(
        checks,
        { scale: 0.6, opacity: 0.35 },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.045, ease: 'back.out(2)' },
      );
    }

    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { scale: 1 },
        { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }
  };

  return (
    <section
      id="pricing"
      className="grain-dark relative bg-teal py-24 text-paper md:py-36"
    >
      <div className="editorial-container relative z-[10] grid grid-cols-12 items-start gap-[28px]">
        <div className="col-span-12 lg:col-span-5">
          <span
            data-thread-anchor="pricing-left"
            className="pointer-events-none mb-2 inline-block h-2 w-2 opacity-0"
            aria-hidden="true"
          />
          <h2 className="h2-editorial var-hover text-paper">One room. Two ways in.</h2>
          <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.6] text-[color:var(--on-dark)]">
            30% purchase parity discount in selected countries. Full refund within 7 days of
            purchase, then no refunds.
          </p>

          {/* Segmented toggle */}
          <div
            role="tablist"
            aria-label="Membership plan"
            className="mt-10 inline-flex items-center rounded-full border border-mint/25 bg-ink/50 p-1.5"
          >
            {(['yearly', 'lifetime'] as const).map((key) => {
              const active = planKey === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => switchPlan(key)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-6 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                    active ? 'bg-mint text-ink' : 'text-white/75 hover:text-paper'
                  }`}
                >
                  {PRICING_PLANS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-[28px] border border-mint/20 bg-ink/60 p-8 md:p-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--rule-dark)] pb-8">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-bold tracking-[-0.04em] text-paper tabular-nums md:text-7xl">
                  ${displayPrice.toLocaleString('en-US')}
                </span>
                <span className="text-[18px] font-medium text-mint">{plan.cadence}</span>
              </div>
              <span className="text-sm font-medium text-white/60">Concept demo pricing</span>
            </div>

            <ul ref={listRef} className="mt-8 space-y-4">
              {PRICING_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-[17px] text-white/85">
                  <span data-plan-check className="mt-1 inline-flex shrink-0">
                    <Check size={19} className="text-mint" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              ref={ctaRef}
              type="button"
              onClick={() =>
                onConceptAction(
                  `Concept demo: "${plan.cta}" selected. No payment or signup is processed.`,
                )
              }
              className="mt-10 inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center rounded-full bg-mint px-8 text-[16px] font-semibold text-ink transition-colors duration-200 hover:bg-mint-deep"
            >
              {plan.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
