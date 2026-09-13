import { useStore } from '@nanostores/preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { $cart, $cartOpen, $coupon, $lastAdded, removeItem, setQty, addToCart } from '../stores/cart';
import type { LiteProduct } from '../data/products';
import { brl, COUPONS, FREE_SHIPPING } from '../lib/format';
import { pixel, sticker } from '../lib/art';
import { useDialog, useMounted, useReducedMotion } from './hooks';

const X = <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg>;

export function useTotals(catalog: LiteProduct[]) {
  const cart = useStore($cart);
  const coupon = useStore($coupon);
  const lines = cart
    .map((i) => ({ ...i, p: catalog.find((p) => p.slug === i.slug)! }))
    .filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const pct = COUPONS[coupon]?.pct ?? 0;
  const discount = subtotal * (pct / 100);
  const after = subtotal - discount;
  const missing = Math.max(0, FREE_SHIPPING - after);
  return { lines, subtotal, discount, after, missing, coupon, pct };
}

function CopyDialog() {
  const last = useStore($lastAdded);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'copy' | 'done'>('idle');
  useEffect(() => {
    if (!last) return;
    setPhase(reduced ? 'done' : 'copy');
    const t1 = setTimeout(() => setPhase('done'), reduced ? 0 : 900);
    const t2 = setTimeout(() => setPhase('idle'), reduced ? 3200 : 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [last?.at]);
  if (phase === 'idle' || !last) return null;
  const many = last.names.length > 1;
  return (
    <div class="copy win win--hard win-pop" role="status" aria-live="polite">
      <div class="win__bar">
        <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('folder', 16) }} />
        <span class="win__title">{phase === 'copy' ? 'Copiando…' : 'Cópia concluída'}</span>
        <span class="win__ctrls"><button type="button" class="win__btn win__btn--close" aria-label="fechar aviso" onClick={() => setPhase('idle')}>{X}</button></span>
      </div>
      <div class="copy__body">
        <div class={`copy__anim ${phase}`} aria-hidden="true">
          <span dangerouslySetInnerHTML={{ __html: pixel('folder', 34) }} />
          <span class="copy__paper" dangerouslySetInnerHTML={{ __html: pixel('shirt', 20) }} />
          <span dangerouslySetInnerHTML={{ __html: pixel('bag', 34) }} />
        </div>
        {phase === 'copy' ? (
          <>
            <p class="copy__txt">copiando <b>{many ? `${last.names.length} peças` : last.names[0]}</b> de <i>C:\Loja</i> para <i>C:\Carrinho</i></p>
            <div class="progress-blocks"><span style={{ width: '100%', transitionDuration: '850ms' }} /></div>
          </>
        ) : (
          <>
            <p class="copy__txt"><b>{many ? `${last.names.length} peças foram` : `${last.names[0]} foi`}</b> pro carrinho \o/</p>
            <div class="copy__actions">
              <button type="button" class="xbtn xbtn--primary" onClick={() => { setPhase('idle'); $cartOpen.set(true); }}>ver carrinho</button>
              <button type="button" class="xbtn" onClick={() => setPhase('idle')}>continuar</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CartWindow({ catalog }: { catalog: LiteProduct[] }) {
  const open = useStore($cartOpen);
  const mounted = useMounted();
  const ref = useRef<HTMLDivElement>(null);
  const { lines, subtotal, discount, after, missing, coupon, pct } = useTotals(catalog);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [codeErr, setCodeErr] = useState('');
  const [undo, setUndo] = useState<{ slug: string; size: string; qty: number; name: string } | null>(null);

  useDialog(ref, open, () => $cartOpen.set(false), true);
  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), 7000);
    return () => clearTimeout(t);
  }, [undo]);
  useEffect(() => {
    const close = () => $cartOpen.set(false);
    document.addEventListener('astro:before-swap', close);
    return () => document.removeEventListener('astro:before-swap', close);
  }, []);

  const applyCoupon = (e: Event) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return setCodeErr('digita o cupom primeiro :)');
    if (!COUPONS[c]) return setCodeErr('esse cupom não existe (ainda). dica: o MSN da miguxa sabe um.');
    $coupon.set(c);
    setCodeErr('');
    setCode('');
  };

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const pctShip = Math.min(100, (after / FREE_SHIPPING) * 100);

  return (
    <>
      <CopyDialog />
      {mounted && (
        <div class={`cart-scrim ${open ? 'is-open' : ''}`} onClick={() => $cartOpen.set(false)} aria-hidden="true" />
      )}
      <div ref={ref} class={`cart win win--hard ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="cart-title" hidden={!mounted || !open}>
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('bag', 16) }} />
          <span class="win__title" id="cart-title">Carrinho de compras ({count} {count === 1 ? 'item' : 'itens'})</span>
          <span class="win__ctrls">
            <button type="button" class="win__btn win__btn--close" aria-label="fechar carrinho" onClick={() => $cartOpen.set(false)} data-autofocus={lines.length ? undefined : ''}>{X}</button>
          </span>
        </div>

        {lines.length === 0 ? (
          <div class="cart__empty">
            <span class="cart__empty-art" dangerouslySetInnerHTML={{ __html: sticker('tamagotchi') }} />
            <p class="cart__empty-title">carrinho vazio :(</p>
            <p>Tá mais vazio que caixa de scraps em dia de semana. Bora encher?</p>
            {undo && (
              <button type="button" class="xbtn" onClick={() => { addToCart([undo]); setUndo(null); }}>desfazer: voltar {undo.name}</button>
            )}
            <div class="cart__empty-cta">
              <a class="btn" href="/loja">ver a loja toda</a>
              <a class="btn btn--lilac" href="/provador">montar um look</a>
            </div>
          </div>
        ) : (
          <>
            <div class="cart__ship">
              {missing > 0 ? (
                <p>faltam <b>{brl(missing)}</b> pro <b>frete grátis</b></p>
              ) : (
                <p><b>oba! frete grátis liberado</b> \o/</p>
              )}
              <div class="progress-blocks progress-blocks--pink" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pctShip)} aria-label="progresso para frete grátis"><span style={{ width: `${pctShip}%` }} /></div>
            </div>

            {undo && (
              <p class="cart__undo" role="status">
                {undo.name} foi pra lixeira.{' '}
                <button type="button" class="link" onClick={() => { addToCart([undo]); setUndo(null); }}>desfazer</button>
              </p>
            )}
            <ul class="cart__list">
              {lines.map((l) => (
                <li key={l.key} class="cart__item">
                  <a href={`/produto/${l.slug}`} class="cart__thumb"><img src={l.p.thumb} alt="" width={72} height={90} loading="lazy" /></a>
                  <div class="cart__info">
                    <a href={`/produto/${l.slug}`} class="cart__name">{l.p.name}</a>
                    <span class="cart__meta">tam. {l.size} · {brl(l.p.price)}</span>
                    {confirm === l.key ? (
                      <div class="cart__confirm" role="group" aria-label="confirmar remoção">
                        <span>mandar pra lixeira?</span>
                        <button type="button" class="xbtn" onClick={() => { setUndo({ slug: l.slug, size: l.size, qty: l.qty, name: l.p.name }); removeItem(l.key); setConfirm(null); }}>sim</button>
                        <button type="button" class="xbtn" onClick={() => setConfirm(null)}>não</button>
                      </div>
                    ) : (
                      <div class="cart__row">
                        <div class="qty" role="group" aria-label={`quantidade de ${l.p.name}`}>
                          <button type="button" onClick={() => (l.qty === 1 ? setConfirm(l.key) : setQty(l.key, l.qty - 1))} aria-label="diminuir">−</button>
                          <output aria-live="polite">{l.qty}</output>
                          <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= Math.min(9, l.p.stock)} aria-label="aumentar">+</button>
                        </div>
                        <button type="button" class="cart__trash" onClick={() => setConfirm(l.key)} aria-label={`remover ${l.p.name}`} dangerouslySetInnerHTML={{ __html: pixel('trash', 18) }} />
                      </div>
                    )}
                  </div>
                  <b class="cart__line">{brl(l.p.price * l.qty)}</b>
                </li>
              ))}
            </ul>

            <div class="cart__foot">
              {coupon ? (
                <p class="cart__coupon-ok">cupom <b>{coupon}</b> aplicado (−{pct}%) <button type="button" class="link" onClick={() => $coupon.set('')}>tirar</button></p>
              ) : (
                <form class="cart__coupon" onSubmit={applyCoupon} noValidate>
                  <label for="cupom" class="sr-only">cupom de desconto</label>
                  <input id="cupom" class="input" placeholder="tem cupom?" value={code} onInput={(e) => { setCode((e.target as HTMLInputElement).value); setCodeErr(''); }} aria-invalid={!!codeErr} aria-describedby={codeErr ? 'cupom-err' : undefined} />
                  <button type="submit" class="xbtn">aplicar</button>
                  {codeErr && <p id="cupom-err" class="field__error">{codeErr}</p>}
                </form>
              )}
              <dl class="cart__totals">
                <div><dt>subtotal</dt><dd>{brl(subtotal)}</dd></div>
                {discount > 0 && <div><dt>desconto</dt><dd>−{brl(discount)}</dd></div>}
                <div><dt>frete</dt><dd>{missing > 0 ? 'calcula no checkout' : 'grátis'}</dd></div>
                <div class="cart__total"><dt>total</dt><dd>{brl(after)}</dd></div>
              </dl>
              <a href="/checkout" class="btn btn--block">finalizar compra →</a>
              <button type="button" class="link cart__continue" onClick={() => $cartOpen.set(false)}>continuar comprando</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
