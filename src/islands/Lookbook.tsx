import { useEffect, useState } from 'preact/hooks';
import type { LiteProduct, VibeId } from '../data/products';
import { vibes } from '../data/products';
import { addToCart } from '../stores/cart';
import { brl } from '../lib/format';
import { pixel } from '../lib/art';

export type Post = {
  id: string; title: string; date: string; vibe: VibeId; src: string; srcset: string; alt: string; caption: string;
  spots: { x: number; y: number; slug: string }[];
  comments: { who: string; text: string }[];
};

function Comments({ post }: { post: Post }) {
  const [list, setList] = useState(post.comments);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const send = (e: Event) => {
    e.preventDefault();
    if (text.trim().length < 2) return setErr('escreve alguma coisinha antes :)');
    setList([...list, { who: 'visitante', text: text.trim() }]);
    setText('');
    setErr('');
  };
  return (
    <div class="lb__comments">
      <p class="lb__ccount">{list.length} comentários</p>
      <ul>
        {list.map((c, i) => <li key={i}><b>{c.who}</b> diz: {c.text}</li>)}
      </ul>
      <form onSubmit={send} class="lb__cform" noValidate>
        <label class="sr-only" for={`c-${post.id}`}>deixar comentário em {post.title}</label>
        <input id={`c-${post.id}`} class="input" placeholder="deixa um recado no flog…" value={text} maxLength={140}
          onInput={(e) => { setText((e.target as HTMLInputElement).value); setErr(''); }} aria-invalid={!!err} aria-describedby={err ? `ce-${post.id}` : `ch-${post.id}`} />
        <button class="xbtn" type="submit">comentar</button>
        {err ? <p id={`ce-${post.id}`} class="field__error">{err}</p> : <p id={`ch-${post.id}`} class="field__hint">seu recado aparece só pra você (é um flog de mentirinha)</p>}
      </form>
    </div>
  );
}

function PostCard({ post, catalog }: { post: Post; catalog: LiteProduct[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [added, setAdded] = useState<string | null>(null);
  const vibe = vibes.find((v) => v.id === post.vibe)!;
  const items = post.spots.map((s) => ({ ...s, p: catalog.find((c) => c.slug === s.slug)! })).filter((s) => s.p);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    const c = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest(`#post-${post.id} .lb__photo`)) setOpen(null); };
    document.addEventListener('keydown', k);
    document.addEventListener('pointerdown', c);
    return () => { document.removeEventListener('keydown', k); document.removeEventListener('pointerdown', c); };
  }, [open]);

  const add = (p: LiteProduct) => {
    addToCart([{ slug: p.slug, size: p.sizes[0], name: p.name }]);
    setAdded(p.slug);
    setTimeout(() => setAdded(null), 1800);
  };

  return (
    <article class="lb__post win" id={`post-${post.id}`} aria-labelledby={`t-${post.id}`}>
      <div class="win__bar">
        <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('camera', 16) }} />
        <span class="win__title">postado em {post.date}</span>
      </div>
      <div class="lb__body">
        <div class="lb__photo">
          <img src={post.src} srcset={post.srcset} sizes="(max-width: 860px) 92vw, 600px" alt={post.alt} loading="lazy" width={600} height={750} />
          {items.map((s, i) => (
            <div class={`lb__spot ${open === i ? 'is-open' : ''} ${s.x > 58 ? 'is-left' : ''} ${s.y > 70 ? 'is-up' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} key={s.slug}>
              <button type="button" class="lb__dot" aria-expanded={open === i} aria-label={`ponto ${i + 1}: peça pra montar o look, ${s.p.name}`} onClick={() => setOpen(open === i ? null : i)}>
                {i + 1}
              </button>
              {open === i && (
                <div class="lb__pop" role="dialog" aria-label={s.p.name}>
                  <img src={s.p.thumb} alt="" width={64} height={80} style={{ objectPosition: s.p.imgPos }} />
                  <div>
                    <p class="lb__pop-kicker">monte com</p>
                    <a href={`/produto/${s.p.slug}`} class="lb__pop-name">{s.p.name}</a>
                    <p class="price">{brl(s.p.price)}</p>
                    {s.p.sizes.length === 1
                      ? <button type="button" class="xbtn" onClick={() => add(s.p)}>{added === s.p.slug ? 'adicionado ✓' : '+ carrinho'}</button>
                      : <a class="xbtn" href={`/produto/${s.p.slug}`}>escolher tamanho</a>}
                  </div>
                </div>
              )}
            </div>
          ))}
          <span class="lb__stamp" aria-hidden="true">{post.date.split(' · ')[0].split(', ')[1]}</span>
        </div>
        <div class="lb__text">
          <p class="lb__vibe"><i style={{ background: vibe.color }} aria-hidden="true" />{vibe.label}</p>
          <h2 id={`t-${post.id}`} class="lb__title">{post.title}</h2>
          <p class="lb__caption">{post.caption}</p>
          <div class="lb__pieces">
            <p class="label">pra montar esse look</p>
            <ol>
              {items.map((s, i) => (
                <li key={s.slug}>
                  <span class="lb__n" aria-hidden="true">{i + 1}</span>
                  <a href={`/produto/${s.p.slug}`}>{s.p.name}</a>
                  <span class="price">{brl(s.p.price)}</span>
                </li>
              ))}
            </ol>
            <p class="field__hint">foto ilustrativa: os números mostram peças da loja pra um look parecido.</p>
          </div>
          <Comments post={post} />
        </div>
      </div>
    </article>
  );
}

export default function Lookbook({ posts, catalog }: { posts: Post[]; catalog: LiteProduct[] }) {
  const [vibe, setVibe] = useState<VibeId | 'todas'>('todas');
  const shown = vibe === 'todas' ? posts : posts.filter((p) => p.vibe === vibe);
  return (
    <div class="lb">
      <div class="lb__filters" role="group" aria-label="filtrar posts por tribo">
        <button type="button" class="chip" aria-pressed={vibe === 'todas'} onClick={() => setVibe('todas')}>todas ({posts.length})</button>
        {vibes.map((v) => {
          const n = posts.filter((p) => p.vibe === v.id).length;
          return n ? (
            <button type="button" class="chip" key={v.id} aria-pressed={vibe === v.id} onClick={() => setVibe(v.id)}>
              <i style={{ background: v.color }} aria-hidden="true" />{v.label} ({n})
            </button>
          ) : null;
        })}
      </div>
      <p class="sr-only" role="status" aria-live="polite">{shown.length} posts</p>
      <div class="lb__feed">
        {shown.map((p) => <PostCard post={p} catalog={catalog} key={p.id} />)}
      </div>
    </div>
  );
}
