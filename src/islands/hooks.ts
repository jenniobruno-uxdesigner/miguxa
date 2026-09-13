import { useEffect, useState } from 'preact/hooks';
import type { RefObject } from 'preact';

export function useMounted() {
  const [m, set] = useState(false);
  useEffect(() => set(true), []);
  return m;
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** prende o foco dentro do painel, fecha com Esc e devolve o foco ao sair */
export function useDialog(ref: RefObject<HTMLElement>, open: boolean, onClose: () => void, lockScroll = false) {
  useEffect(() => {
    if (!open || !ref.current) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const first = el.querySelector<HTMLElement>('[data-autofocus]') ?? el.querySelector<HTMLElement>(FOCUSABLE);
    requestAnimationFrame(() => first?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key !== 'Tab') return;
      const items = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((i) => i.offsetParent !== null);
      if (!items.length) return;
      const a = items[0], b = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    if (lockScroll) document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      if (lockScroll) document.documentElement.style.overflow = '';
      if (prev && document.contains(prev)) prev.focus();
    };
  }, [open]);
}

export function useReducedMotion() {
  const [r, set] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const upd = () => set(mq.matches || document.documentElement.dataset.motion === 'off');
    upd();
    mq.addEventListener('change', upd);
    const obs = new MutationObserver(upd);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
    return () => { mq.removeEventListener('change', upd); obs.disconnect(); };
  }, []);
  return r;
}
