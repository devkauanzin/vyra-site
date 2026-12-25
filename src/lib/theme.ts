type Theme = 'dark' | 'light';

const KEY = 'vyra-theme';
const root = document.documentElement;

export const currentTheme = (): Theme => (root.dataset['theme'] === 'light' ? 'light' : 'dark');

function readSaved(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function apply(theme: Theme): void {
  root.dataset['theme'] = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'light'));
  });
  document.dispatchEvent(new CustomEvent('vyra:theme', { detail: theme }));
}

/** Troca o tema abrindo um círculo a partir do ponto clicado. */
function switchFrom(origin: Element): void {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Navegação privada pode bloquear o armazenamento; o tema vale só nesta visita.
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply(next);
    return;
  }

  if (!('startViewTransition' in document)) {
    root.classList.add('theme-fade');
    apply(next);
    setTimeout(() => root.classList.remove('theme-fade'), 600);
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document
    .startViewTransition(() => apply(next))
    .ready.then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 750,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => undefined);
}

export function initTheme(): void {
  apply(currentTheme());

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => switchFrom(button));
  });

  // Sem escolha salva, o site acompanha a preferência do sistema.
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
    if (!readSaved()) apply(event.matches ? 'light' : 'dark');
  });
}
