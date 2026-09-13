import type { LiteProduct } from '../data/products';
import { sticker } from '../lib/art';
import ProductTile from './ProductTile';

export default function ProductRow({ items, label, cta }: { items: LiteProduct[]; label: string; cta?: { href: string; title: string; text: string } }) {
  return (
    <ul class="tile-row" aria-label={label}>
      {items.map((p) => (
        <li key={p.slug}><ProductTile p={p} /></li>
      ))}
      {cta && items.length % 4 !== 0 && (
        <li class="tile-cta">
          <a href={cta.href}>
            <span class="tile-cta__art" dangerouslySetInnerHTML={{ __html: sticker('butterfly') }} />
            <b>{cta.title}</b>
            <span>{cta.text}</span>
            <span class="btn btn--sm btn--lilac">abrir →</span>
          </a>
        </li>
      )}
    </ul>
  );
}
