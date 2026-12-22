import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function TiltTile({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 8; // max 4deg tilt
    const ry = (px - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
      spotRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(150,238,218,0.14), transparent 70%)`;
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    if (spotRef.current) spotRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative overflow-hidden rounded-[28px] border border-[var(--rule-dark)] bg-ink/45 p-7 transition-transform duration-300 ease-out md:p-9 ${className ?? ''}`}
      style={{ willChange: 'transform' }}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex h-full flex-col justify-between gap-6">{children}</div>
    </div>
  );
}

const FEEDBACK_AREAS = ['writing', 'design', 'lead gen', 'mindset'] as const;

export default function WhatsInside() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hours, setHours] = useState(190);
  const [profileScore, setProfileScore] = useState(92);
  const [chatStep, setChatStep] = useState(2);
  const [cleaned, setCleaned] = useState(true);
  const [areaIdx, setAreaIdx] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const obj = { h: 0, s: 42 };
      gsap.to(obj, {
        h: 190,
        s: 92,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
        onUpdate: () => {
          setHours(Math.round(obj.h));
          setProfileScore(Math.round(obj.s));
        },
      });
    },
    { scope: sectionRef },
  );

  // Looping chat bubble & redline demo
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const chatTimer = window.setInterval(() => {
      setChatStep((prev) => (prev + 1) % 3);
    }, 2800);
    const editTimer = window.setInterval(() => {
      setCleaned((prev) => !prev);
      setAreaIdx((prev) => (prev + 1) % FEEDBACK_AREAS.length);
    }, 2600);
    return () => {
      clearInterval(chatTimer);
      clearInterval(editTimer);
    };
  }, []);

  const ringRadius = 38;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - profileScore / 100);

  return (
    <section
      id="inside"
      ref={sectionRef}
      className="grain-dark relative bg-teal py-24 text-paper md:py-36"
    >
      <div className="editorial-container relative z-[10]">
        <div className="mb-14 grid grid-cols-12 items-end gap-[28px] md:mb-20">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="h2-editorial var-hover text-paper">What&apos;s inside</h2>
          </div>
          <div className="col-span-12 flex items-end lg:col-span-5 lg:justify-end">
            <span
              data-thread-anchor="bento-entry"
              className="pointer-events-none mr-4 h-2 w-2 opacity-0"
              aria-hidden="true"
            />
            <p className="max-w-[42ch] text-[18px] leading-[1.6] text-[color:var(--on-dark)]">
              Live coaching, real feedback on the work in front of you, and a room full of founders
              building in public.
            </p>
          </div>
        </div>

        {/* Deliberately varied asymmetric bento grid */}
        <div className="grid grid-cols-12 gap-[28px]">
          {/* Largest tile: Quarterly paid trip to Bosnia */}
          <TiltTile className="col-span-12 min-h-[380px] lg:col-span-7 lg:row-span-2">
            <div className="flex flex-col gap-3">
              <span className="text-[14px] font-medium text-mint">Every quarter</span>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-paper md:text-5xl">
                Quarterly paid trip to Bosnia
              </h3>
              <p className="max-w-[48ch] text-[17px] leading-[1.6] text-[color:var(--on-dark)]">
                Every quarter, one member wins a paid 3-day trip to Bosnia and Herzegovina. Flights,
                hotel and in-person coaching included.
              </p>
            </div>

            <div
              className="relative mt-4 min-h-[220px] flex-1 overflow-hidden rounded-[18px] border border-mint/15 p-6"
              style={{
                backgroundImage:
                  'linear-gradient(145deg, #103A33 0%, #071A17 55%, #06100E 100%)',
              }}
            >
              <svg
                viewBox="0 0 560 220"
                className="h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 48 168 Q 280 18 492 126"
                  stroke="rgba(150,238,218,0.2)"
                  strokeWidth="2"
                />
                <path
                  d="M 48 168 Q 280 18 492 126"
                  stroke="#96EEDA"
                  strokeWidth="2"
                  className="flight-path-anim"
                />
                <circle cx="48" cy="168" r="5" fill="#96EEDA" />
                <circle cx="492" cy="126" r="7" fill="#FFFFFF" />
                <circle
                  cx="492"
                  cy="126"
                  r="18"
                  stroke="#96EEDA"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <text
                  x="48"
                  y="196"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="12"
                  fontFamily="Instrument Sans, sans-serif"
                >
                  Your city
                </text>
                <text
                  x="412"
                  y="162"
                  fill="#96EEDA"
                  fontSize="12"
                  fontFamily="Instrument Sans, sans-serif"
                >
                  Bosnia &amp; Herzegovina
                </text>
              </svg>
              <span className="absolute right-5 bottom-4 text-xs font-medium text-white/55">
                Photo: Bosnia &amp; Herzegovina trip
              </span>
            </div>
          </TiltTile>

          {/* Weekly live masterclasses: animated waveform */}
          <TiltTile className="col-span-12 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[14px] font-medium text-mint">Live weekly</span>
              <span className="text-xs font-medium text-white/55">Q&amp;As · Clinics</span>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-paper md:text-3xl">
              Weekly live masterclasses and Q&amp;As
            </h3>
            <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
              {[0.5, 0.9, 0.65, 1, 0.45, 0.8, 0.95, 0.55, 0.85, 0.6, 0.9, 0.48, 0.72, 0.92, 0.5, 0.78].map(
                (h, i) => (
                  <span
                    key={i}
                    className="wave-bar h-full w-full rounded-full bg-mint/80"
                    style={{
                      height: `${Math.round(h * 100)}%`,
                      animationDelay: `${(i * 0.09).toFixed(2)}s`,
                    }}
                  />
                ),
              )}
            </div>
          </TiltTile>

          {/* Ask Jasmin, 24/5 */}
          <TiltTile className="col-span-12 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-mint">Direct thread</span>
              <span className="text-xs font-medium text-white/55">24/5 access</span>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-paper">
              Ask Jasmin, 24/5
            </h3>
            <div className="flex flex-col gap-3">
              <div className="self-end rounded-[12px] rounded-br-sm bg-white/10 px-4 py-2.5 text-sm text-paper">
                {chatStep === 0
                  ? 'Typing a draft hook question...'
                  : 'Should I keep the contrarian line or open with the result?'}
              </div>
              <div
                className={`self-start rounded-[12px] rounded-bl-sm bg-mint px-4 py-2.5 text-sm font-medium text-ink transition-opacity duration-500 ${
                  chatStep === 2 ? 'opacity-100' : 'opacity-30'
                }`}
              >
                Lead with the tension. Save the result for line three.
              </div>
            </div>
          </TiltTile>

          {/* 1:1 expert feedback */}
          <TiltTile className="col-span-12 md:col-span-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-mint">1:1 expert feedback</span>
              <span className="text-xs font-medium text-white/60 capitalize">
                {FEEDBACK_AREAS[areaIdx]}
              </span>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-ink/70 p-4 text-[15px] leading-relaxed">
              <p className="text-white/65">
                <span
                  className={
                    cleaned
                      ? 'text-white/40 line-through decoration-rose-400/80'
                      : 'text-paper'
                  }
                >
                  We help founders grow their personal brand online.
                </span>{' '}
                <span
                  className={`transition-opacity duration-500 ${
                    cleaned ? 'text-mint opacity-100' : 'opacity-35'
                  }`}
                >
                  We turn founder expertise into inbound pipeline.
                </span>
              </p>
            </div>
            <p className="text-sm text-[color:var(--on-dark)]">
              Direct markups across writing, design, lead gen, and mindset.
            </p>
          </TiltTile>

          {/* 190+ hours of video */}
          <TiltTile className="col-span-12 md:col-span-5 lg:col-span-3">
            <span className="text-[14px] font-medium text-mint">Replay library</span>
            <div className="font-display text-6xl font-bold tracking-[-0.04em] text-paper tabular-nums">
              {hours}+
            </div>
            <p className="text-sm text-[color:var(--on-dark)]">
              hours of video across workshops, tear-downs, and guest talks.
            </p>
          </TiltTile>

          {/* Guest sessions */}
          <TiltTile className="col-span-12 md:col-span-6 lg:col-span-4">
            <span className="text-[14px] font-medium text-mint">Guest sessions</span>
            <div className="flex items-center -space-x-3">
              {['CD', 'CL', 'KF', '+'].map((initials, i) => (
                <div
                  key={initials}
                  aria-label={initials === '+' ? 'More guest mentors' : `Guest placeholder ${i + 1}`}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-teal text-sm font-semibold"
                  style={{
                    backgroundColor: i === 3 ? '#96EEDA' : '#123A34',
                    color: i === 3 ? '#06100E' : '#FFFFFF',
                  }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <p className="text-sm text-[color:var(--on-dark)]">
              Operators invited in to break down positioning, sales DMs, and ICP clarity.
            </p>
          </TiltTile>

          {/* Profile reviews */}
          <TiltTile className="col-span-12 md:col-span-6 lg:col-span-12">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="text-[14px] font-medium text-mint">Profile reviews</span>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-[-0.025em] text-paper md:text-3xl">
                  Structured line-by-line reviews before you hit post
                </h3>
                <p className="mt-2 text-sm text-[color:var(--on-dark)]">
                  Banner, headline, about section, and featured offer scored with specific rewrites.
                  Placeholder sample score shown.
                </p>
              </div>
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(150,238,218,0.16)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="#96EEDA"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="font-display absolute text-2xl font-bold text-paper tabular-nums">
                  {profileScore}
                </span>
              </div>
            </div>
          </TiltTile>
        </div>
      </div>
    </section>
  );
}
