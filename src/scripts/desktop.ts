/* Comportamentos globais do "desktop": janelas (minimizar, fechar, arrastar),
   letreiro pausável e rastro de brilho no cursor. */

let z = 30;

function bindWindows(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-win-min]:not([data-bound])').forEach((btn) => {
    btn.dataset.bound = '';
    btn.addEventListener('click', () => {
      const win = btn.closest('.win');
      if (!win) return;
      const shaded = win.classList.toggle('is-shaded');
      btn.setAttribute('aria-expanded', String(!shaded));
      btn.setAttribute('aria-label', btn.getAttribute('aria-label')!
        .replace(shaded ? 'minimizar' : 'restaurar', shaded ? 'restaurar' : 'minimizar')
        .replace(shaded ? 'minimize' : 'restore', shaded ? 'restore' : 'minimize'));
    });
  });
  root.querySelectorAll<HTMLElement>('[data-win-close]:not([data-bound])').forEach((btn) => {
    btn.dataset.bound = '';
    btn.addEventListener('click', () => {
      const win = btn.closest<HTMLElement>('.win');
      if (!win) return;
      win.animate?.([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.9)' }], { duration: 160, easing: 'ease-in' }).finished
        .then(() => (win.hidden = true))
        .catch(() => (win.hidden = true));
    });
  });
}

function bindDrag() {
  const can = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
  document.addEventListener('pointerdown', (e) => {
    if (!can.matches || e.button !== 0) return;
    const bar = (e.target as HTMLElement).closest<HTMLElement>('.win__bar');
    if (!bar || (e.target as HTMLElement).closest('button, a, input')) return;
    const win = bar.closest<HTMLElement>('.win[data-drag]');
    if (!win) return;
    e.preventDefault();
    const [tx, ty] = (win.style.translate || '0px 0px').split(' ').map((v) => parseFloat(v) || 0);
    const sx = e.clientX, sy = e.clientY;
    win.classList.add('is-dragging');
    win.style.zIndex = String(++z);
    bar.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      win.style.translate = `${tx + dx}px ${ty + dy}px`;
    };
    const up = () => {
      win.classList.remove('is-dragging');
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
      bar.removeEventListener('pointercancel', up);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
    bar.addEventListener('pointercancel', up);
  });
  const mark = () => document.querySelectorAll<HTMLElement>('.win[data-drag]').forEach((w) => (can.matches ? w.setAttribute('data-drag-ready', '') : w.removeAttribute('data-drag-ready')));
  mark();
  can.addEventListener('change', mark);
  new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
}

function bindTickers() {
  document.querySelectorAll<HTMLElement>('[data-ticker-toggle]:not([data-bound])').forEach((btn) => {
    btn.dataset.bound = '';
    btn.addEventListener('click', () => {
      const t = btn.closest('[data-ticker]')!;
      const paused = t.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'continuar letreiro' : 'pausar letreiro');
    });
  });
}

function bindSparkles() {
  const fine = window.matchMedia('(pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let last = 0;
  let live = 0;
  const glyphs = ['✦', '✧', '⋆', '♥'];
  const colors = ['#ff7ac6', '#c7b3ff', '#a8daff', '#ffd15c', '#ff3fa4'];
  document.addEventListener('pointermove', (e) => {
    const root = document.documentElement;
    if (!fine.matches || reduced.matches || root.dataset.sparkles === 'off' || root.dataset.motion === 'off') return;
    const now = performance.now();
    if (now - last < 45 || live > 18) return;
    last = now;
    const s = document.createElement('span');
    s.className = 'cursor-spark';
    s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
    s.style.left = `${e.clientX}px`;
    s.style.top = `${e.clientY}px`;
    s.style.color = colors[(Math.random() * colors.length) | 0];
    s.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}px`);
    s.setAttribute('aria-hidden', 'true');
    document.body.appendChild(s);
    live++;
    setTimeout(() => { s.remove(); live--; }, 750);
  }, { passive: true });
}

let booted = false;
function init() {
  bindWindows();
  bindTickers();
  if (!booted) {
    booted = true;
    bindDrag();
    bindSparkles();
  }
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:after-swap', () => {
  const r = document.documentElement;
  r.dataset.motion = localStorage.getItem('miguxa:motion') === 'off' ? 'off' : 'on';
  r.dataset.sparkles = localStorage.getItem('miguxa:sparkles') === 'off' ? 'off' : 'on';
});
