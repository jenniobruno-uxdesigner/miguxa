import { persistentAtom } from '@nanostores/persistent';
import { atom } from 'nanostores';

export const $startOpen = atom(false);
export const $playerOpen = atom(false);
export const $controlOpen = atom(false);
export const $shutdown = atom(false);

export const $sparkles = persistentAtom<'on' | 'off'>('miguxa:sparkles', 'on');
export const $motion = persistentAtom<'on' | 'off'>('miguxa:motion', 'on');

export type Toast = { id: number; text: string; icon?: string };
export const $toasts = atom<Toast[]>([]);
export function toast(text: string, icon = '✦') {
  const t = { id: Date.now() + Math.random(), text, icon };
  $toasts.set([...$toasts.get(), t]);
  setTimeout(() => $toasts.set($toasts.get().filter((x) => x.id !== t.id)), 3200);
}
