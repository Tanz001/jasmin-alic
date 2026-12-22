import { PLACEHOLDER_WINS } from '../data/content';

function WinCard({ id, tall }: { id: string; tall?: boolean }) {
  return (
    <article
      className={`flex w-[300px] shrink-0 flex-col justify-between rounded-[22px] border border-[var(--rule-light)] bg-paper p-7 text-ink md:w-[340px] ${
        tall ? 'min-h-[250px]' : 'min-h-[210px]'
      }`}
    >
      <div className="space-y-2">
        <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
          Testimonial placeholder
        </p>
        <div className="space-y-2 pt-2" aria-hidden="true">
          <div className="h-2.5 w-full rounded-full bg-ink/8" />
          <div className="h-2.5 w-5/6 rounded-full bg-ink/8" />
          {tall && <div className="h-2.5 w-2/3 rounded-full bg-ink/8" />}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--rule-light)] pt-4 text-xs text-muted">
        <div>
          <span className="block font-medium text-ink/70">Name</span>
          <span className="block">—</span>
        </div>
        <div>
          <span className="block font-medium text-ink/70">Role</span>
          <span className="block">—</span>
        </div>
        <div>
          <span className="block font-medium text-ink/70">Result</span>
          <span className="block">—</span>
        </div>
      </div>
      <span className="sr-only">Placeholder slot {id}</span>
    </article>
  );
}

export default function WallOfWins() {
  const rowOne = PLACEHOLDER_WINS.slice(0, 6);
  const rowTwo = PLACEHOLDER_WINS.slice(6, 12);

  return (
    <section
      id="wins"
      className="on-light marquee-wrapper relative overflow-hidden bg-wash py-24 text-ink md:py-36"
    >
      <div className="editorial-container relative z-[10] mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="h2-editorial var-hover text-ink">Wall of wins</h2>
        </div>
        <span
          data-thread-anchor="wins-mid"
          className="pointer-events-none h-2 w-2 opacity-0"
          aria-hidden="true"
        />
        <p className="max-w-[40ch] text-[18px] leading-[1.6] text-muted">
          Twelve reserved slots for verified member stories. No invented quotes or numbers in this
          concept preview.
        </p>
      </div>

      <div className="relative z-[10] flex flex-col gap-7">
        {/* Row 1 drifting left */}
        <div className="flex w-max animate-marquee-wins-left items-stretch gap-7 pr-7">
          {[...rowOne, ...rowOne].map((card, i) => (
            <WinCard key={`r1-${card.id}-${i}`} id={card.id} tall={card.tall} />
          ))}
        </div>

        {/* Row 2 drifting right */}
        <div className="flex w-max animate-marquee-wins-right items-stretch gap-7 pr-7">
          {[...rowTwo, ...rowTwo].map((card, i) => (
            <WinCard key={`r2-${card.id}-${i}`} id={card.id} tall={card.tall} />
          ))}
        </div>
      </div>
    </section>
  );
}
