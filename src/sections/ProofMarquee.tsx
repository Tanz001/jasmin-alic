import { PROOF_BRANDS } from '../data/content';

export default function ProofMarquee() {
  const repeated = [...PROOF_BRANDS, ...PROOF_BRANDS];

  return (
    <section
      aria-label="Featured and associated brands"
      className="on-light marquee-wrapper relative overflow-hidden border-b border-[var(--rule-light)] bg-paper py-10 text-ink"
    >
      <div className="flex w-max animate-marquee-slow items-center gap-16 pr-16 md:gap-24 md:pr-24">
        {repeated.map((brand, idx) => (
          <span
            key={`${brand}-${idx}`}
            className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-[-0.03em] text-muted/75 transition-colors duration-200 hover:text-ink md:text-3xl"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}
