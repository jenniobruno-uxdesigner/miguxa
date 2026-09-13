import { persistentAtom } from '@nanostores/persistent';
import { atom, computed } from 'nanostores';

export type CartItem = { key: string; slug: string; size: string; qty: number };

const json = { encode: JSON.stringify, decode: JSON.parse };

export const $cart = persistentAtom<CartItem[]>('miguxa:cart', [], json);
export const $coupon = persistentAtom<string>('miguxa:coupon', '');
export const $cartOpen = atom(false);
/** último item adicionado: dispara o diálogo "copiando para o carrinho" */
export const $lastAdded = atom<{ names: string[]; at: number } | null>(null);

export const $count = computed($cart, (c) => c.reduce((s, i) => s + i.qty, 0));

export function addToCart(items: { slug: string; size: string; qty?: number; name: string }[]) {
  const next = [...$cart.get()];
  for (const it of items) {
    const key = `${it.slug}|${it.size}`;
    const found = next.find((i) => i.key === key);
    if (found) found.qty = Math.min(found.qty + (it.qty ?? 1), 9);
    else next.push({ key, slug: it.slug, size: it.size, qty: it.qty ?? 1 });
  }
  $cart.set(next.map((i) => ({ ...i })));
  $lastAdded.set({ names: items.map((i) => i.name), at: Date.now() });
}

export function setQty(key: string, qty: number) {
  if (qty <= 0) return removeItem(key);
  $cart.set($cart.get().map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 9) } : i)));
}

export function removeItem(key: string) {
  $cart.set($cart.get().filter((i) => i.key !== key));
}

export function clearCart() {
  $cart.set([]);
  $coupon.set('');
}
