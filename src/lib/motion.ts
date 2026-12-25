import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

/** A classe é definida no <head>, antes da primeira pintura. Só falta se a pessoa desligou o movimento. */
export const motionEnabled = document.documentElement.classList.contains('motion');

/** Mouse ou trackpad: libera os efeitos que seguem o cursor. */
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis: Lenis | undefined;

/** Liga a rolagem suave (Lenis) ao ScrollTrigger (GSAP). No toque, a rolagem continua nativa. */
export function initSmoothScroll(): void {
  if (!motionEnabled) return;

  lenis = new Lenis({ anchors: true, lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const lockScroll = (locked: boolean): void => {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

export const jumpTo = (top: number): void => {
  if (lenis) lenis.scrollTo(top, { immediate: true });
  else scrollTo({ top, behavior: 'instant' });
};

/** Botões que ligam e desligam o movimento. A página recarrega para montar a outra versão. */
export function initMotionToggle(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((button) => {
    if (motionEnabled) button.textContent = 'Reduzir movimento';
    button.addEventListener('click', () => {
      try {
        localStorage.setItem('vyra-motion', motionEnabled ? 'off' : 'on');
      } catch {
        // Sem armazenamento não há como lembrar a escolha.
        return;
      }
      location.reload();
    });
  });
}

/** Título que sobe linha por linha, acompanhando a rolagem. */
function revealLines(element: Element): void {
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

/** Título que se alarga, da letra condensada à expandida, enquanto atravessa a tela. */
function revealStretch(element: Element): void {
  gsap.fromTo(
    element,
    { '--w': 75 },
    {
      '--w': 125,
      ease: 'none',
      scrollTrigger: { trigger: element, start: 'top bottom', end: 'top 20%', scrub: 0.4 },
    },
  );
}

/** Texto que acende palavra por palavra, no ritmo da leitura. */
function revealWords(element: Element): void {
  SplitText.create(element, {
    type: 'words',
    aria: 'none',
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top 82%', end: 'bottom 45%', scrub: 0.4 },
        },
      ),
  });
}

export function revealAll(): void {
  if (!motionEnabled) return;
  const kinds = { lines: revealLines, stretch: revealStretch, words: revealWords };
  for (const [kind, reveal] of Object.entries(kinds)) {
    document.querySelectorAll(`[data-reveal='${kind}']`).forEach(reveal);
  }
}

export { gsap, ScrollTrigger, SplitText };
