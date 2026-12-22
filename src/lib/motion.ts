import type Lenis from 'lenis';

export const MOTION = {
  easeEntrance: 'expo.out',
  easeWipe: 'expo.inOut',
  easeUI: 'power2.out',
  easeAccordion: 'power2.inOut',
  easeArc: 'power3.inOut',
  easeDigit: 'power3.out',
  easeElastic: 'elastic.out(1, 0.4)',
  lenisDuration: 1.15,
  lenisEasing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  backToTopDuration: 1.6,
};

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToTarget(target: string | number, duration = 1.2) {
  if (prefersReducedMotion()) {
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' });
      return;
    }
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'auto' });
    return;
  }

  if (activeLenis) {
    activeLenis.scrollTo(target, { duration, easing: MOTION.lenisEasing });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function splitWords(text: string): string[] {
  return text.trim().split(/\s+/);
}
