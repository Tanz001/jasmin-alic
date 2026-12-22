import { useState } from 'react';
import { Check } from 'lucide-react';
import { SOUND_FAMILIAR_LINES } from '../data/content';
import { scrollToTarget } from '../lib/motion';

export default function SoundFamiliar() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleLine = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const count = selected.length;
  const reachedGoal = count >= 3;

  return (
    <section
      id="sound-familiar"
      className="on-light relative overflow-x-clip bg-wash py-24 text-ink md:py-36"
    >
      <div className="editorial-container relative z-[10] grid grid-cols-12 gap-[28px]">
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
          <span
            data-thread-anchor="familiar-left"
            className="pointer-events-none h-2 w-2 opacity-0"
            aria-hidden="true"
          />
          <h2 className="h2-editorial var-hover text-ink">Sound familiar?</h2>
          <p className="max-w-[34ch] text-[18px] leading-[1.6] text-muted">
            Select the lines that describe where you are right now. Three is enough.
          </p>

          {/* Progress chain */}
          <div className="mt-4 flex items-center gap-3" aria-live="polite">
            {reachedGoal ? (
              <div className="flex flex-col items-start gap-5 pt-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-500 ease-out">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                    Sounds like you. Welcome to Link Up.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToTarget('#pricing')}
                    className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-paper transition-colors hover:bg-teal"
                  >
                    See membership options
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((step) => {
                  const filled = count > step;
                  return (
                    <div key={step} className="flex items-center">
                      <span
                        className={`h-4 w-4 rounded-full border-2 transition-colors duration-300 ${
                          filled ? 'border-ink bg-mint' : 'border-ink/25 bg-transparent'
                        }`}
                      />
                      {step < 2 && (
                        <span
                          className={`h-[2px] w-8 transition-colors duration-300 ${
                            count > step + 1 ? 'bg-ink' : 'bg-ink/20'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
                <span className="ml-2 text-sm font-medium text-muted tabular-nums">
                  {count} of 3
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <ul className="flex flex-col divide-y divide-[var(--rule-light)] border-y border-[var(--rule-light)]">
            {SOUND_FAMILIAR_LINES.map((line, idx) => {
              const isSelected = selected.includes(idx);
              return (
                <li key={line}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleLine(idx)}
                    className="group relative flex min-h-[84px] w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-colors"
                  >
                    <span className="relative inline-block">
                      <span
                        className={`font-display text-2xl font-semibold tracking-[-0.025em] transition-colors duration-300 md:text-4xl ${
                          isSelected ? 'text-ink' : 'text-ink/75 group-hover:text-ink'
                        }`}
                      >
                        {line}
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bottom-1 left-0 h-[3px] origin-left bg-mint-deep transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          transform: isSelected ? 'scaleX(1)' : 'scaleX(0)',
                        }}
                      />
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isSelected
                          ? 'border-ink bg-mint text-ink'
                          : 'border-ink/25 text-transparent group-hover:border-ink/60'
                      }`}
                    >
                      <Check size={16} strokeWidth={2.5} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
