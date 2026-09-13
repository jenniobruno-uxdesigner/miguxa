import { useStore } from '@nanostores/preact';
import { $cartOpen, $count } from '../stores/cart';
import { pixel } from '../lib/art';
import { useMounted } from './hooks';

export default function CartButton() {
  const count = useStore($count);
  const mounted = useMounted();
  const n = mounted ? count : 0;
  return (
    <button
      type="button"
      class="cartbtn"
      onClick={() => $cartOpen.set(true)}
      aria-label={`abrir carrinho, ${n} ${n === 1 ? 'item' : 'itens'}`}
    >
      <span dangerouslySetInnerHTML={{ __html: pixel('bag', 26) }} />
      <span class="cartbtn__label">carrinho</span>
      <span class={`cartbtn__count ${n ? 'is-on' : ''}`} key={n} aria-hidden="true">{n}</span>
    </button>
  );
}
