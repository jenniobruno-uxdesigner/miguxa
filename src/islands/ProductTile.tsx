import { useState } from 'preact/hooks';
import type { LiteProduct } from '../data/products';
import { vibes } from '../data/products';
import { addToCart } from '../stores/cart';
import { brl, installments } from '../lib/format';

export function Badges({ p }: { p: LiteProduct }) {
  return (
    <span class="tile__badges">
      {p.kind === 'original' && <span class="badge badge--orig">original 200X</span>}
      {p.isNew && <span class="badge badge--new">novo drop</span>}
      {p.stock <= 3 && <span class="badge badge--last">{p.stock === 1 ? 'só 1 peça' : `últimas ${p.stock}`}</span>}
    </span>
  );
}

export default function ProductTile({ p, sizesHint = true }: { p: LiteProduct; sizesHint?: boolean }) {
  const [picking, setPicking] = useState(false);
  const [added, setAdded] = useState(false);
  const vibe = vibes.find((v) => v.id === p.vibes[0])!;

  const add = (size: string) => {
    addToCart([{ slug: p.slug, size, name: p.name }]);
    setPicking(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article class="tile">
      <a href={`/produto/${p.slug}`} class="tile__img" tabIndex={-1} aria-hidden="true">
        <img
          src={p.thumb}
          srcset={`${p.thumb} 360w, ${p.thumb2x} 720w`}
          sizes="(max-width: 640px) 50vw, 300px"
          alt=""
          loading="lazy"
          decoding="async"
          width={360}
          height={450}
          style={{ objectPosition: p.imgPos }}
        />
        <Badges p={p} />
      </a>
      <div class="tile__body">
        <h3 class="tile__name"><a href={`/produto/${p.slug}`}>{p.name}</a></h3>
        <p class="tile__vibe"><i style={{ background: vibe.color }} aria-hidden="true" />{vibe.label}</p>
        <p class="price tile__price">
          {p.compareAt && <s aria-label={`de ${brl(p.compareAt)}`}>{brl(p.compareAt)}</s>}
          <span>{brl(p.price)}</span>
        </p>
        <p class="tile__inst">{installments(p.price)}</p>
        {picking ? (
          <div class="tile__sizes" role="group" aria-label={`escolha o tamanho de ${p.name}`}>
            <span class="tile__sizes-label">tamanho?</span>
            {p.sizes.map((s) => (
              <button type="button" class="chip" onClick={() => add(s)} key={s}>{s}</button>
            ))}
            <button type="button" class="tile__cancel" onClick={() => setPicking(false)} aria-label="cancelar">×</button>
          </div>
        ) : (
          <button
            type="button"
            class={`btn btn--sm btn--white tile__add ${added ? 'is-added' : ''}`}
            onClick={() => (p.sizes.length === 1 ? add(p.sizes[0]) : setPicking(true))}
            aria-label={`adicionar ${p.name} ao carrinho`}
          >
            {added ? 'no carrinho ✓' : sizesHint && p.sizes.length > 1 ? '+ carrinho' : '+ carrinho'}
          </button>
        )}
      </div>
    </article>
  );
}
