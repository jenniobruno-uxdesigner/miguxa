import type { LiteProduct } from '../data/products';
import ProductTile from './ProductTile';

export default function ProductRow({ items, label }: { items: LiteProduct[]; label: string }) {
  return (
    <ul class="tile-row" aria-label={label}>
      {items.map((p) => (
        <li key={p.slug}><ProductTile p={p} /></li>
      ))}
    </ul>
  );
}
