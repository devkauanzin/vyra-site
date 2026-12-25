import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

/** A classe é definida no <head>, antes da primeira pintura, conforme a preferência da pessoa. */
export const motionEnabled = document.documentElement.classList.contains('motion');

let lenis: Lenis | undefined;

/** Liga a rolagem suave (Lenis) ao ScrollTrigger (GSAP). No toque, a rolagem continua nativa. */
export function initSmoothScroll(): void {
  if (!motionEnabled) return;

  lenis = new Lenis({ anchors: true, lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const lockScroll = (locked: boolean): void => {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

/** Título que sobe linha por linha, acompanhando a rolagem. */
export function revealHeading(element: Element): void {
  if (!motionEnabled) return;

  SplitText.create(element, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 105,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 92%', end: 'top 48%', scrub: 0.6 },
      }),
  });
}

export { gsap, ScrollTrigger, SplitText };
