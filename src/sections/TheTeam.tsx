import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TEAM_MEMBERS } from '../data/content';
import { prefersReducedMotion } from '../lib/motion';

export default function TheTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !floatRef.current) return;
    xToRef.current = gsap.quickTo(floatRef.current, 'x', { duration: 0.45, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(floatRef.current, 'y', { duration: 0.45, ease: 'power3.out' });
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !sectionRef.current || !xToRef.current || !yToRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    xToRef.current(e.clientX - rect.left + 24);
    yToRef.current(e.clientY - rect.top - 130);
  };

  const activeMember = activeIdx !== null ? TEAM_MEMBERS[activeIdx] : null;

  return (
    <section
      id="coaches"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveIdx(null)}
      className="grain-dark relative overflow-x-clip bg-ink pt-36 pb-24 text-paper md:pt-44 md:pb-36"
    >
      {/* Floating cursor-following portrait placeholder (desktop) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-[25] hidden h-[290px] w-[230px] overflow-hidden rounded-[20px] border border-mint/30 p-5 transition-opacity duration-300 lg:flex lg:flex-col lg:justify-end ${
          activeMember ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: activeMember?.gradient ?? TEAM_MEMBERS[0].gradient,
        }}
      >
        <span className="text-xs font-medium text-mint">{activeMember?.role}</span>
        <span className="font-display mt-1 text-lg font-semibold text-paper">
          {activeMember?.photoLabel}
        </span>
      </div>

      <div className="editorial-container relative z-[10]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <h2 className="h2-editorial var-hover text-paper">The coaches beside you</h2>
          </div>
          <span
            data-thread-anchor="team-line"
            className="pointer-events-none h-2 w-2 opacity-0"
            aria-hidden="true"
          />
          <p className="max-w-[40ch] text-[18px] leading-[1.6] text-[color:var(--on-dark)]">
            Five specialists reviewing your posts, visuals, offers, and mindset inside the room.
          </p>
        </div>

        <ul className="divide-y divide-[var(--rule-dark)] border-y border-[var(--rule-dark)]">
          {TEAM_MEMBERS.map((member, idx) => {
            const isActive = activeIdx === idx;
            return (
              <li
                key={member.name}
                onPointerEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onBlur={() => setActiveIdx(null)}
                tabIndex={0}
                className="group relative flex flex-col gap-5 py-8 outline-none focus-visible:ring-2 focus-visible:ring-mint md:flex-row md:items-center md:justify-between md:py-10"
              >
                {/* Connecting mint thread highlight on active row */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-mint transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
                />

                <span
                  className={`font-display text-3xl font-semibold tracking-[-0.03em] transition-colors duration-300 md:text-5xl ${
                    isActive ? 'text-mint' : 'text-paper'
                  }`}
                >
                  {member.name}
                </span>

                <span className="text-[17px] font-medium text-[color:var(--on-dark)] md:text-xl">
                  {member.role}
                </span>

                {/* Stacked inline portrait on mobile */}
                <div
                  className="flex aspect-[16/10] w-full flex-col justify-end rounded-[16px] border border-mint/15 p-5 lg:hidden"
                  style={{ backgroundImage: member.gradient }}
                >
                  <span className="text-xs font-medium text-mint">{member.photoLabel}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
