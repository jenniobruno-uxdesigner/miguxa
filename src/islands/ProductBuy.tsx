import { useState } from 'preact/hooks';
import type { LiteProduct } from '../data/products';
import { addToCart } from '../stores/cart';
import { brl, FREE_SHIPPING } from '../lib/format';

export default function ProductBuy({ p }: { p: LiteProduct }) {
  const single = p.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? p.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);
  const [state, setState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [cep, setCep] = useState('');
  const [ship, setShip] = useState<null | { error?: string; opts?: { name: string; days: string; price: number }[] }>(null);
  const max = Math.min(9, p.stock);

  const add = (go?: boolean) => {
    if (!size) { setErr(true); document.getElementById('tam-legend')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    setState('adding');
    setTimeout(() => {
      addToCart([{ slug: p.slug, size, qty, name: p.name }]);
      setState('added');
      if (go) location.href = '/checkout';
      setTimeout(() => setState('idle'), 2200);
    }, 350);
  };

  const calc = (e: Event) => {
    e.preventDefault();
    const d = cep.replace(/\D/g, '');
    if (d.length !== 8) return setShip({ error: 'CEP tem 8 números, tipo 01310-100.' });
    const region = Number(d[0]);
    const base = region <= 3 ? 14.9 : region <= 6 ? 19.9 : 24.9;
    const free = p.price * qty >= FREE_SHIPPING;
    setShip({
      opts: [
        { name: 'PAC', days: region <= 3 ? '4 a 7 dias úteis' : '6 a 10 dias úteis', price: free ? 0 : base },
        { name: 'Sedex', days: region <= 3 ? '1 a 3 dias úteis' : '3 a 5 dias úteis', price: base + 13 },
      ],
    });
  };

  const stockMsg = p.stock === 1 ? 'peça única: só tem 1' : p.stock <= 5 ? `corre: últimas ${p.stock} unidades` : 'tem em estoque';

  return (
    <div class="buy">
      {!single && (
        <fieldset class={`buy__sizes ${err ? 'has-error' : ''}`} aria-describedby={err ? 'tam-err' : undefined}>
          <legend id="tam-legend">
            tamanho {size && <b>· {size}</b>}
            <a href="#medidas" class="link buy__guide">tabela de medidas</a>
          </legend>
          <div class="buy__size-list">
            {p.sizes.map((s) => (
              <label class="buy__size" key={s}>
                <input type="radio" name="tamanho" value={s} checked={size === s} onChange={() => { setSize(s); setErr(false); }} />
                <span>{s}</span>
              </label>
            ))}
          </div>
          {err && <p id="tam-err" class="field__error" role="alert">escolhe um tamanho antes de adicionar :)</p>}
        </fieldset>
      )}

      <div class="buy__row">
        <div class="qty" role="group" aria-label="quantidade">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1} aria-label="diminuir quantidade">−</button>
          <output aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty(Math.min(max, qty + 1))} disabled={qty >= max} aria-label="aumentar quantidade">+</button>
        </div>
        <p class={`buy__stock ${p.stock <= 5 ? 'is-low' : ''}`}><i aria-hidden="true" />{stockMsg}</p>
      </div>

      <div class="buy__cta">
        <button type="button" class={`btn buy__add ${state}`} onClick={() => add()} disabled={state === 'adding'}>
          {state === 'adding' ? 'copiando pro carrinho…' : state === 'added' ? 'foi pro carrinho ✓' : `adicionar ao carrinho · ${brl(p.price * qty)}`}
        </button>
        <button type="button" class="btn btn--lilac" onClick={() => add(true)} disabled={state === 'adding'}>comprar agora</button>
      </div>

      <form class="buy__ship" onSubmit={calc} noValidate>
        <label for="cep-prod" class="label">calcular frete</label>
        <div class="buy__ship-row">
          <input id="cep-prod" class="input" inputMode="numeric" autocomplete="postal-code" placeholder="00000-000" maxLength={9} value={cep}
            onInput={(e) => { const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 8); setCep(v.length > 5 ? `${v.slice(0, 5)}-${v.slice(5)}` : v); setShip(null); }}
            aria-invalid={!!ship?.error} aria-describedby={ship?.error ? 'cep-prod-err' : undefined} />
          <button type="submit" class="xbtn">calcular</button>
        </div>
        {ship?.error && <p id="cep-prod-err" class="field__error" role="alert">{ship.error}</p>}
        {ship?.opts && (
          <ul class="buy__ship-opts" role="status">
            {ship.opts.map((o) => (
              <li key={o.name}><b>{o.name}</b> <span>{o.days}</span> <strong>{o.price === 0 ? 'grátis' : brl(o.price)}</strong></li>
            ))}
            <li class="buy__ship-note">estimativa de loja fictícia, só pra mostrar como seria</li>
          </ul>
        )}
      </form>
    </div>
  );
}
