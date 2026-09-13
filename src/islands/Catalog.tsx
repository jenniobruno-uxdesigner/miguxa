import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { CategoryId, LiteProduct, VibeId } from '../data/products';
import { categories, vibes } from '../data/products';
import { addToCart } from '../stores/cart';
import { brl } from '../lib/format';
import { pixel, sticker } from '../lib/art';
import ProductTile, { Badges } from './ProductTile';
import { useDialog } from './hooks';

type Sort = 'destaque' | 'novidades' | 'menor-preco' | 'maior-preco' | 'nome';
type Filters = { cats: CategoryId[]; vibes: VibeId[]; tipo: 'todos' | 'original' | 'releitura'; sizes: string[]; max: number; q: string };

const SIZE_ORDER = ['PP', 'P', 'M', 'G', 'GG', '34', '35', '36', '37', '38', '39', '40', '42', '44', 'único'];
const PRICE_MAX = 300;
const EMPTY: Filters = { cats: [], vibes: [], tipo: 'todos', sizes: [], max: PRICE_MAX, q: '' };
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function apply(list: LiteProduct[], f: Filters, skip?: keyof Filters) {
  const q = norm(f.q.trim());
  return list.filter((p) =>
    (skip === 'cats' || !f.cats.length || f.cats.includes(p.category)) &&
    (skip === 'vibes' || !f.vibes.length || p.vibes.some((v) => f.vibes.includes(v))) &&
    (skip === 'tipo' || f.tipo === 'todos' || p.kind === f.tipo) &&
    (skip === 'sizes' || !f.sizes.length || p.sizes.some((s) => f.sizes.includes(s))) &&
    (skip === 'max' || p.price <= f.max) &&
    (!q || norm(`${p.name} ${p.color} ${p.blurb} ${p.category} ${p.vibes.join(' ')}`).includes(q)),
  );
}

function sortList(list: LiteProduct[], s: Sort) {
  const l = [...list];
  if (s === 'novidades') l.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  if (s === 'menor-preco') l.sort((a, b) => a.price - b.price);
  if (s === 'maior-preco') l.sort((a, b) => b.price - a.price);
  if (s === 'nome') l.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  return l;
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function FilterPanel({ list, f, set, idp }: { list: LiteProduct[]; f: Filters; set: (f: Filters) => void; idp: string }) {
  const byCat = apply(list, f, 'cats');
  const byVibe = apply(list, f, 'vibes');
  const bySize = apply(list, f, 'sizes');
  const byTipo = apply(list, f, 'tipo');
  const sizes = SIZE_ORDER.filter((s) => list.some((p) => p.sizes.includes(s)));
  return (
    <div class="fp">
      <fieldset class="fp__group">
        <legend>categoria</legend>
        {categories.map((c) => {
          const n = byCat.filter((p) => p.category === c.id).length;
          return (
            <label class={`fp__check ${n === 0 && !f.cats.includes(c.id) ? 'is-empty' : ''}`} key={c.id}>
              <input type="checkbox" checked={f.cats.includes(c.id)} onChange={() => set({ ...f, cats: toggle(f.cats, c.id) })} />
              <span class="fp__box" aria-hidden="true" />
              <span dangerouslySetInnerHTML={{ __html: pixel(c.icon, 16) }} />
              <span class="fp__lbl">{c.label}</span>
              <span class="fp__n">{n}</span>
            </label>
          );
        })}
      </fieldset>

      <fieldset class="fp__group">
        <legend>tribo</legend>
        <div class="fp__chips">
          {vibes.map((v) => {
            const n = byVibe.filter((p) => p.vibes.includes(v.id)).length;
            return (
              <button type="button" key={v.id} class="chip" aria-pressed={f.vibes.includes(v.id)} onClick={() => set({ ...f, vibes: toggle(f.vibes, v.id) })}>
                <i class="fp__dot" style={{ background: v.color }} aria-hidden="true" />{v.label} <small>({n})</small>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset class="fp__group">
        <legend>tipo de peça</legend>
        {([['todos', 'todas'], ['original', 'só originais 200X'], ['releitura', 'só releituras']] as const).map(([v, l]) => (
          <label class="fp__radio" key={v}>
            <input type="radio" name={`${idp}-tipo`} checked={f.tipo === v} onChange={() => set({ ...f, tipo: v })} />
            <span class="fp__dotbox" aria-hidden="true" />
            <span class="fp__lbl">{l}</span>
            <span class="fp__n">{v === 'todos' ? byTipo.length : byTipo.filter((p) => p.kind === v).length}</span>
          </label>
        ))}
      </fieldset>

      <fieldset class="fp__group">
        <legend>tamanho</legend>
        <div class="fp__sizes">
          {sizes.map((s) => {
            const n = bySize.filter((p) => p.sizes.includes(s)).length;
            return (
              <button type="button" key={s} class="chip fp__size" aria-pressed={f.sizes.includes(s)} disabled={n === 0 && !f.sizes.includes(s)} onClick={() => set({ ...f, sizes: toggle(f.sizes, s) })} aria-label={`tamanho ${s}, ${n} peças`}>
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset class="fp__group">
        <legend>preço até</legend>
        <div class="fp__range">
          <input id={`${idp}-max`} type="range" min={30} max={PRICE_MAX} step={10} value={f.max} onInput={(e) => set({ ...f, max: Number((e.target as HTMLInputElement).value) })} aria-valuetext={f.max >= PRICE_MAX ? 'qualquer preço' : `até ${brl(f.max)}`} />
          <output for={`${idp}-max`}>{f.max >= PRICE_MAX ? 'qualquer preço' : `até ${brl(f.max)}`}</output>
        </div>
      </fieldset>
    </div>
  );
}

export default function Catalog({ products }: { products: LiteProduct[] }) {
  const [f, setF] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<Sort>('destaque');
  const [view, setView] = useState<'icones' | 'detalhes'>('icones');
  const [sheet, setSheet] = useState(false);
  const [ready, setReady] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  useDialog(sheetRef, sheet, () => setSheet(false), true);

  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    const cats = (sp.get('categoria')?.split(',') ?? []).filter((c) => categories.some((x) => x.id === c)) as CategoryId[];
    const vs = (sp.get('tribo')?.split(',') ?? []).filter((c) => vibes.some((x) => x.id === c)) as VibeId[];
    const tipo = sp.get('tipo');
    setF({
      ...EMPTY,
      cats,
      vibes: vs,
      tipo: tipo === 'original' || tipo === 'releitura' ? tipo : 'todos',
      q: sp.get('q') ?? '',
      sizes: sp.get('tam')?.split(',') ?? [],
    });
    const o = sp.get('ordem') as Sort | null;
    if (o) setSort(o);
    try { const v = localStorage.getItem('miguxa:view'); if (v === 'detalhes') setView(v); } catch { /* sem storage */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const sp = new URLSearchParams();
    if (f.q) sp.set('q', f.q);
    if (f.cats.length) sp.set('categoria', f.cats.join(','));
    if (f.vibes.length) sp.set('tribo', f.vibes.join(','));
    if (f.tipo !== 'todos') sp.set('tipo', f.tipo);
    if (f.sizes.length) sp.set('tam', f.sizes.join(','));
    if (sort !== 'destaque') sp.set('ordem', sort);
    const url = `${location.pathname}${sp.toString() ? `?${sp}` : ''}`;
    history.replaceState(history.state, '', url);
  }, [f, sort, ready]);

  const results = useMemo(() => sortList(apply(products, f), sort), [products, f, sort]);
  const activeCount = f.cats.length + f.vibes.length + f.sizes.length + (f.tipo !== 'todos' ? 1 : 0) + (f.max < PRICE_MAX ? 1 : 0);
  const path = f.cats.length === 1 ? categories.find((c) => c.id === f.cats[0])!.label : f.vibes.length === 1 ? vibes.find((v) => v.id === f.vibes[0])!.label : 'tudo';

  const chips: { label: string; clear: () => void }[] = [
    ...(f.q ? [{ label: `busca: "${f.q}"`, clear: () => setF({ ...f, q: '' }) }] : []),
    ...f.cats.map((c) => ({ label: categories.find((x) => x.id === c)!.label, clear: () => setF({ ...f, cats: f.cats.filter((x) => x !== c) }) })),
    ...f.vibes.map((v) => ({ label: vibes.find((x) => x.id === v)!.label, clear: () => setF({ ...f, vibes: f.vibes.filter((x) => x !== v) }) })),
    ...(f.tipo !== 'todos' ? [{ label: f.tipo === 'original' ? 'originais' : 'releituras', clear: () => setF({ ...f, tipo: 'todos' }) }] : []),
    ...f.sizes.map((s) => ({ label: `tam. ${s}`, clear: () => setF({ ...f, sizes: f.sizes.filter((x) => x !== s) }) })),
    ...(f.max < PRICE_MAX ? [{ label: `até ${brl(f.max)}`, clear: () => setF({ ...f, max: PRICE_MAX }) }] : []),
  ];

  const setViewSaved = (v: 'icones' | 'detalhes') => { setView(v); try { localStorage.setItem('miguxa:view', v); } catch { /* sem storage */ } };

  return (
    <div class="cat">
      <aside class="cat__side win win--lilac" aria-label="filtros">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('search', 16) }} />
          <span class="win__title">filtros {activeCount ? `(${activeCount})` : ''}</span>
        </div>
        <div class="cat__side-body">
          <FilterPanel list={products} f={f} set={setF} idp="d" />
          {activeCount > 0 && <button type="button" class="xbtn cat__clear" onClick={() => setF({ ...EMPTY, q: f.q })}>limpar filtros</button>}
        </div>
      </aside>

      <section class="cat__main win" aria-labelledby="cat-title">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('folder', 16) }} />
          <span class="win__title" id="cat-title">C:\Loja\{path}</span>
          <span class="win__ctrls" aria-hidden="true">
            <span class="win__btn"><svg viewBox="0 0 10 10"><path d="M1 8h8" stroke="#2b1638" stroke-width="2.4" /></svg></span>
            <span class="win__btn"><svg viewBox="0 0 10 10"><rect x="1.2" y="1.2" width="7.6" height="7.6" fill="none" stroke="#2b1638" stroke-width="1.8" /><path d="M1 2.5h8" stroke="#2b1638" stroke-width="2" /></svg></span>
            <span class="win__btn win__btn--close"><svg viewBox="0 0 10 10"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg></span>
          </span>
        </div>
        <div class="cat__toolbar">
          <label class="cat__search">
            <span class="sr-only">buscar na loja</span>
            <span dangerouslySetInnerHTML={{ __html: pixel('search', 16) }} aria-hidden="true" />
            <input type="search" class="input" placeholder="buscar: saint-tropez, crochê, rosa…" value={f.q} onInput={(e) => setF({ ...f, q: (e.target as HTMLInputElement).value })} />
          </label>
          <button type="button" class="xbtn cat__filters-btn" onClick={() => setSheet(true)} aria-haspopup="dialog">
            <span dangerouslySetInnerHTML={{ __html: pixel('search', 14) }} aria-hidden="true" /> filtros{activeCount ? ` (${activeCount})` : ''}
          </button>
          <label class="cat__sort">
            <span>ordenar</span>
            <select class="input" value={sort} onChange={(e) => setSort((e.target as HTMLSelectElement).value as Sort)}>
              <option value="destaque">destaques</option>
              <option value="novidades">novidades primeiro</option>
              <option value="menor-preco">menor preço</option>
              <option value="maior-preco">maior preço</option>
              <option value="nome">nome (A–Z)</option>
            </select>
          </label>
          <div class="cat__views" role="group" aria-label="modo de exibição">
            <button type="button" class="xbtn" aria-pressed={view === 'icones'} onClick={() => setViewSaved('icones')} title="ícones grandes">▦ <span>ícones</span></button>
            <button type="button" class="xbtn" aria-pressed={view === 'detalhes'} onClick={() => setViewSaved('detalhes')} title="detalhes">☰ <span>detalhes</span></button>
          </div>
        </div>

        {chips.length > 0 && (
          <div class="cat__chips">
            {chips.map((c) => (
              <button type="button" class="chip is-on" onClick={c.clear} key={c.label} aria-label={`remover filtro ${c.label}`}>{c.label} <span aria-hidden="true">×</span></button>
            ))}
            <button type="button" class="link cat__clearall" onClick={() => setF(EMPTY)}>limpar tudo</button>
          </div>
        )}

        <p class="cat__status" role="status" aria-live="polite">{results.length} {results.length === 1 ? 'objeto' : 'objetos'}{activeCount || f.q ? ` de ${products.length}` : ''}</p>

        {results.length === 0 ? (
          <div class="cat__empty">
            <span class="cat__empty-art" dangerouslySetInnerHTML={{ __html: sticker('smiley') }} />
            <p class="cat__empty-title">nenhum arquivo encontrado</p>
            <p>A pesquisa não achou peças com esses filtros. Tenta tirar um filtro ou buscar outra palavra.</p>
            <button type="button" class="btn btn--sm" onClick={() => setF(EMPTY)}>limpar busca e filtros</button>
          </div>
        ) : view === 'icones' ? (
          <ul class="cat__grid">
            {results.map((p) => <li key={p.slug}><ProductTile p={p} /></li>)}
          </ul>
        ) : (
          <div class="scroll-x">
            <table class="cat__table">
              <thead><tr><th scope="col"><span class="sr-only">foto</span></th><th scope="col">nome</th><th scope="col">tribo</th><th scope="col">tamanhos</th><th scope="col">preço</th><th scope="col"><span class="sr-only">ação</span></th></tr></thead>
              <tbody>
                {results.map((p) => (
                  <tr key={p.slug}>
                    <td><img src={p.thumb} alt="" width={44} height={55} loading="lazy" style={{ objectPosition: p.imgPos }} /></td>
                    <td><a href={`/produto/${p.slug}`} class="cat__tname">{p.name}</a><Badges p={p} /></td>
                    <td>{p.vibes.map((v) => vibes.find((x) => x.id === v)!.label).join(', ')}</td>
                    <td>{p.sizes.join(' · ')}</td>
                    <td class="price">{brl(p.price)}</td>
                    <td>
                      {p.sizes.length === 1
                        ? <button type="button" class="xbtn" onClick={() => addToCart([{ slug: p.slug, size: p.sizes[0], name: p.name }])}>+ carrinho</button>
                        : <a class="xbtn" href={`/produto/${p.slug}`}>escolher tam.</a>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {sheet && (
        <div class="cat__sheet-scrim" onClick={() => setSheet(false)} aria-hidden="true" />
      )}
      <div ref={sheetRef} class={`cat__sheet win win--lilac win--hard ${sheet ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="filtros" hidden={!sheet}>
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('search', 16) }} />
          <span class="win__title">filtros</span>
          <span class="win__ctrls">
            <button type="button" class="win__btn win__btn--close" aria-label="fechar filtros" onClick={() => setSheet(false)}>
              <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg>
            </button>
          </span>
        </div>
        <div class="cat__sheet-body">
          <FilterPanel list={products} f={f} set={setF} idp="m" />
        </div>
        <div class="cat__sheet-foot">
          <button type="button" class="xbtn" onClick={() => setF({ ...EMPTY, q: f.q })} disabled={!activeCount}>limpar</button>
          <button type="button" class="btn btn--sm" onClick={() => setSheet(false)}>ver {results.length} {results.length === 1 ? 'peça' : 'peças'}</button>
        </div>
      </div>
    </div>
  );
}
