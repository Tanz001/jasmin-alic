import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    const xTo = gsap.quickTo(dot, 'x', { duration: 0.24, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.24, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const playEl = target?.closest('[data-cursor="play"]');
      const interactiveEl = target?.closest('a, button, [role="button"], summary');

      if (playEl) {
        setLabel('Play');
        setActive(true);
      } else if (interactiveEl) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => {
      gsap.to(dot, { opacity: 0, duration: 0.2 });
    };
    const onEnter = () => {
      gsap.to(dot, { opacity: 1, duration: 0.2 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="custom-cursor-layer pointer-events-none fixed top-0 left-0 z-[999] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color] duration-300 ease-out"
      style={{
        width: active ? 64 : 12,
        height: active ? 64 : 12,
        backgroundColor: '#96EEDA',
        mixBlendMode: 'difference',
        willChange: 'transform',
      }}
    >
      {label && (
        <span className="font-display text-[12px] font-semibold tracking-tight text-ink">
          {label}
        </span>
      )}
    </div>
  );
}
