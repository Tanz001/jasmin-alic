import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { prefersReducedMotion, scrollToTarget } from '../lib/motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const menuOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (mobileOpen) {
        setVisible(true);
        return;
      }
      if (y < 80) {
        setVisible(true);
      } else if (y > lastY.current + 6) {
        setVisible(false);
      } else if (y < lastY.current - 6) {
        setVisible(true);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion() && menuOverlayRef.current) {
      const items = menuOverlayRef.current.querySelectorAll('[data-mobile-link]');
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'expo.out' },
      );
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-transform duration-300 ease-out ${
          visible ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{
          backgroundColor: scrolled ? 'rgba(6, 16, 14, 0.88)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(150, 238, 218, 0.14)' : '1px solid transparent',
        }}
      >
        <div className="editorial-container flex h-[76px] items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => handleLink(e, '#top')}
            className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-[-0.03em] text-paper transition-opacity hover:opacity-80"
          >
            Link Up
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[15px] font-medium text-white/80 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="shrink-0 whitespace-nowrap transition-colors hover:text-mint"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={(e) => handleLink(e, '#pricing')}
              className="hidden min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full bg-mint px-5 text-[14px] font-semibold text-ink transition-colors duration-200 hover:bg-mint-deep md:inline-flex"
            >
              Become a member
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-paper lg:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          ref={menuOverlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-28 pb-12 lg:hidden"
        >
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                data-mobile-link
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="font-display text-4xl font-semibold tracking-[-0.03em] text-paper transition-colors hover:text-mint"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            data-mobile-link
            type="button"
            onClick={(e) => handleLink(e, '#pricing')}
            className="min-h-[52px] w-full cursor-pointer rounded-full bg-mint px-6 text-base font-semibold text-ink transition-colors hover:bg-mint-deep"
          >
            Become a member
          </button>
        </div>
      )}
    </>
  );
}
