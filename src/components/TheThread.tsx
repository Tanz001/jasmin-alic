import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface AnchorPos {
  x: number;
  y: number;
}

function buildSmoothThreadPath(points: AnchorPos[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const dy = curr.y - prev.y;
    const cp1x = prev.x + (i % 2 === 0 ? 48 : -48);
    const cp1y = prev.y + dy * 0.42;
    const cp2x = curr.x + (i % 2 === 0 ? -42 : 42);
    const cp2y = curr.y - dy * 0.36;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return d;
}

export default function TheThread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;

    const computePath = () => {
      const root = document.getElementById('page-root');
      if (!root) return;

      const rootRect = root.getBoundingClientRect();
      const docW = Math.max(root.scrollWidth, document.documentElement.clientWidth);
      const docH = Math.max(root.scrollHeight, document.documentElement.scrollHeight);

      svg.setAttribute('viewBox', `0 0 ${docW} ${docH}`);
      svg.style.width = `${docW}px`;
      svg.style.height = `${docH}px`;

      const anchorNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-thread-anchor]'));
      const pts: AnchorPos[] = anchorNodes
        .map((node) => {
          const r = node.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return null;
          return {
            x: r.left - rootRect.left + r.width / 2,
            y: r.top - rootRect.top + r.height / 2,
          };
        })
        .filter((p): p is AnchorPos => p !== null)
        .sort((a, b) => a.y - b.y);

      // Build graceful fallback waypoints if anchors aren't laid out yet
      const finalPts: AnchorPos[] =
        pts.length >= 2
          ? pts
          : [
              { x: docW * 0.14, y: window.innerHeight * 0.85 },
              { x: docW * 0.72, y: docH * 0.35 },
              { x: docW * 0.28, y: docH * 0.65 },
              { x: docW * 0.5, y: docH - 180 },
            ];

      const d = buildSmoothThreadPath(finalPts);
      path.setAttribute('d', d);

      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;

      if (prefersReducedMotion()) {
        path.style.strokeDashoffset = '0';
        return;
      }

      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }

      path.style.strokeDashoffset = `${length}`;

      const tween = gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });
      triggerRef.current = tween.scrollTrigger ?? null;
    };

    const rafId = requestAnimationFrame(() => {
      computePath();
      ScrollTrigger.refresh();
    });

    const ro = new ResizeObserver(() => {
      computePath();
    });
    const root = document.getElementById('page-root');
    if (root) ro.observe(root);

    window.addEventListener('resize', computePath);
    const timeoutId = window.setTimeout(computePath, 650);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      ro.disconnect();
      window.removeEventListener('resize', computePath);
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-[8] hidden overflow-visible md:block"
      fill="none"
    >
      <defs>
        <linearGradient id="linkup-thread-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#96EEDA" stopOpacity="0.82" />
          <stop offset="86%" stopColor="#96EEDA" stopOpacity="0.72" />
          <stop offset="93%" stopColor="#06100E" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#06100E" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        stroke="url(#linkup-thread-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
