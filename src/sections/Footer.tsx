import { ArrowUp } from 'lucide-react';
import { MOTION, scrollToTarget } from '../lib/motion';

export default function Footer() {
  return (
    <footer className="grain-dark relative border-t border-[var(--rule-dark)] bg-ink py-14 text-paper">
      <div className="editorial-container relative z-[10] flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="max-w-[56ch] text-[15px] text-white/70">
          Unofficial concept design. Not affiliated with Link Up or Jasmin Alić.
        </p>

        <button
          type="button"
          onClick={() => scrollToTarget(0, MOTION.backToTopDuration)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] font-medium text-paper transition-colors hover:border-mint hover:text-mint"
        >
          <span>Back to top</span>
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
