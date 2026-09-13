import { getImage } from 'astro:assets';
import { products, type LiteProduct } from '../data/products';

let cache: Promise<LiteProduct[]> | null = null;

/** catálogo leve com miniaturas otimizadas, para passar às ilhas */
export function liteCatalog(): Promise<LiteProduct[]> {
  cache ??= Promise.all(
    products.map(async ({ img, details, pairs, ...p }) => {
      const [a, b] = await Promise.all([
        getImage({ src: img, width: 360, format: 'webp', quality: 72 }),
        getImage({ src: img, width: 720, format: 'webp', quality: 70 }),
      ]);
      return { ...p, thumb: a.src, thumb2x: b.src };
    }),
  );
  return cache;
}
