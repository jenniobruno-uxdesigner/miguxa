import { useStore } from '@nanostores/preact';
import { useEffect, useState } from 'preact/hooks';
import type { LiteProduct } from '../data/products';
import { $coupon, clearCart } from '../stores/cart';
import { brl, COUPONS, FREE_SHIPPING, pix } from '../lib/format';
import { pixel, sticker } from '../lib/art';
import { useMounted, useReducedMotion } from './hooks';
import { useTotals } from './CartWindow';

type Data = { nome: string; email: string; tel: string; cep: string; rua: string; numero: string; comp: string; bairro: string; cidade: string; uf: string; frete: 'pac' | 'sedex'; pag: 'pix' | 'boleto' | 'cartao'; parcelas: string; aceite: boolean };
type Err = Partial<Record<keyof Data, string>>;
const STEPS = ['entrega', 'pagamento', 'revisão'];
const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

function Field({ id, label, error, hint, children, class: cls }: { id: string; label: string; error?: string; hint?: string; children: any; class?: string }) {
  return (
    <div class={`field ${cls ?? ''}`}>
      <label for={id}>{label}</label>
      {children}
      {error ? <p id={`${id}-e`} class="field__error">{error}</p> : hint ? <p id={`${id}-h`} class="field__hint">{hint}</p> : null}
    </div>
  );
}

function FakeQR() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const cells: string[] = [];
  for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
    const finder = (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17);
    if (finder) {
      const lx = x > 17 ? x - 18 : x, ly = y > 17 ? y - 18 : y;
      const ring = lx === 0 || ly === 0 || lx === 6 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4);
      if (ring) cells.push(`M${x} ${y}h1v1h-1z`);
    } else if (rnd() > 0.55) cells.push(`M${x} ${y}h1v1h-1z`);
  }
  return <svg viewBox="-2 -2 29 29" class="co__qr" role="img" aria-label="QR code de enfeite, não é um Pix de verdade"><rect x="-2" y="-2" width="29" height="29" fill="#fff" /><path d={cells.join('')} fill="#2b1638" /></svg>;
}

export default function Checkout({ catalog }: { catalog: LiteProduct[] }) {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const { lines, subtotal, discount, after } = useTotals(catalog);
  const coupon = useStore($coupon);
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>({ nome: '', email: '', tel: '', cep: '', rua: '', numero: '', comp: '', bairro: '', cidade: '', uf: '', frete: 'pac', pag: 'pix', parcelas: '1', aceite: false });
  const [err, setErr] = useState<Err>({});
  const [cepState, setCepState] = useState<'idle' | 'loading' | 'ok' | 'fail'>('idle');
  const [code, setCode] = useState('');
  const [codeErr, setCodeErr] = useState('');
  const [phase, setPhase] = useState<'form' | 'installing' | 'done'>('form');
  const [progress, setProgress] = useState(0);
  const [order, setOrder] = useState<null | { id: string; total: number; items: number; pag: Data['pag']; email: string; frete: Data['frete'] }>(null);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setD((x) => ({ ...x, [k]: v })); if (err[k]) setErr((e) => ({ ...e, [k]: undefined })); };

  const region = Number(d.cep.replace(/\D/g, '')[0] ?? 9);
  const base = region <= 3 ? 14.9 : region <= 6 ? 19.9 : 24.9;
  const pacPrice = after >= FREE_SHIPPING ? 0 : base;
  const sedexPrice = base + 13;
  const shipping = d.frete === 'pac' ? pacPrice : sedexPrice;
  const pixOff = d.pag === 'pix' ? (after + shipping) - pix(after + shipping) : 0;
  const total = after + shipping - pixOff;

  useEffect(() => {
    const digits = d.cep.replace(/\D/g, '');
    if (digits.length !== 8) { setCepState('idle'); return; }
    setCepState('loading');
    const ctl = new AbortController();
    fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: ctl.signal })
      .then((r) => r.json())
      .then((j) => {
        if (j.erro) { setCepState('fail'); setErr((e) => ({ ...e, cep: 'não achamos esse CEP. confere ou preenche o endereço na mão.' })); return; }
        setD((x) => ({ ...x, rua: j.logradouro || x.rua, bairro: j.bairro || x.bairro, cidade: j.localidade || x.cidade, uf: j.uf || x.uf }));
        setCepState('ok');
        setErr((e) => ({ ...e, cep: undefined, rua: undefined, bairro: undefined, cidade: undefined, uf: undefined }));
      })
      .catch((e) => { if (e.name !== 'AbortError') setCepState('fail'); });
    return () => ctl.abort();
  }, [d.cep]);

  const validate = (s: number): Err => {
    const e: Err = {};
    if (s === 0) {
      if (d.nome.trim().split(/\s+/).length < 2) e.nome = 'nome e sobrenome, por favor';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'e-mail inválido: confere o @ e o ponto';
      if (d.tel && d.tel.replace(/\D/g, '').length < 10) e.tel = 'telefone com DDD, tipo (11) 91234-5678';
      if (d.cep.replace(/\D/g, '').length !== 8) e.cep = 'CEP tem 8 números';
      if (!d.rua.trim()) e.rua = 'falta a rua';
      if (!d.numero.trim()) e.numero = 'falta o número (ou "s/n")';
      if (!d.bairro.trim()) e.bairro = 'falta o bairro';
      if (!d.cidade.trim()) e.cidade = 'falta a cidade';
      if (!d.uf) e.uf = 'escolhe o estado';
    }
    if (s === 2 && !d.aceite) e.aceite = 'marca a caixinha pra concluir';
    return e;
  };

  const next = () => {
    const e = validate(step);
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`co-${first}`)?.focus(); return; }
    if (step < 2) { setStep(step + 1); document.getElementById('co-top')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); return; }
    finish();
  };

  const finish = () => {
    const id = `MGX-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrder({ id, total, items: lines.reduce((s, l) => s + l.qty, 0), pag: d.pag, email: d.email.trim(), frete: d.frete });
    setPhase('installing');
    let p = 0;
    const t = setInterval(() => {
      p += reduced ? 100 : 7 + Math.random() * 12;
      setProgress(Math.min(100, p));
      if (p >= 100) { clearInterval(t); setTimeout(() => { setPhase('done'); clearCart(); }, reduced ? 0 : 450); }
    }, 160);
  };

  const applyCoupon = () => {
    const c = code.trim().toUpperCase();
    if (!COUPONS[c]) return setCodeErr('cupom não encontrado');
    $coupon.set(c); setCode(''); setCodeErr('');
  };

  if (!mounted) return <div class="co__loading win"><p>carregando o assistente…</p></div>;

  if (phase === 'installing') {
    return (
      <div class="co__install win win--hard" role="status" aria-live="polite">
        <div class="win__bar"><span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('disc', 16) }} /><span class="win__title">Instalando seu pedido…</span></div>
        <div class="co__install-body">
          <span class="co__install-art" dangerouslySetInnerHTML={{ __html: sticker('cd') }} />
          <p>{progress < 35 ? 'copiando peças para a caixinha…' : progress < 70 ? 'embrulhando com papel de seda e adesivo…' : 'registrando o pedido nos correios de mentirinha…'}</p>
          <div class="progress-blocks"><span style={{ width: `${progress}%` }} /></div>
          <p class="co__install-small">tempo restante: {Math.max(0, Math.round((100 - progress) / 18))} segundos (juramos)</p>
        </div>
      </div>
    );
  }

  if (phase === 'done' && order) {
    return (
      <div class="co__done win win--mint win--hard">
        <div class="win__bar"><span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('smile', 16) }} /><span class="win__title">Assistente concluído</span></div>
        <div class="co__done-body">
          <div class="co__done-head">
            <span class="co__done-art" dangerouslySetInnerHTML={{ __html: sticker('heart') }} />
            <div>
              <h2 class="co__done-title">pedido <span class="co__nowrap">{order.id}</span> concluído \o/</h2>
              <p>{order.items} {order.items === 1 ? 'peça' : 'peças'} · {brl(order.total)} · confirmação iria para <b>{order.email}</b></p>
            </div>
          </div>
          <p class="co__disclaimer">Isso foi uma simulação: a Miguxa é fictícia, então nada foi cobrado e nenhuma peça vai sair daqui. Mas deu vontade, né?</p>
          {order.pag === 'pix' && (
            <div class="co__pix">
              <FakeQR />
              <div><p><b>Pix de enfeite</b></p><p>Numa loja de verdade, o QR code do Pix apareceria aqui, válido por 30 minutos.</p></div>
            </div>
          )}
          <ol class="co__track" aria-label="acompanhamento do pedido">
            <li class="is-done"><i aria-hidden="true" />pedido recebido</li>
            <li class="is-now"><i aria-hidden="true" />{order.pag === 'pix' ? 'aguardando Pix' : order.pag === 'boleto' ? 'aguardando boleto' : 'pagamento em análise'}</li>
            <li><i aria-hidden="true" />separando e embrulhando</li>
            <li><i aria-hidden="true" />enviado por {order.frete === 'pac' ? 'PAC' : 'Sedex'}</li>
            <li><i aria-hidden="true" />chegou! tira foto no espelho</li>
          </ol>
          <div class="co__done-cta">
            <a href="/loja" class="btn">voltar pra loja</a>
            <a href="/lookbook" class="btn btn--baby">ver o lookbook</a>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div class="co__empty win win--hard">
        <div class="win__bar"><span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('bag', 16) }} /><span class="win__title">Assistente de compra</span></div>
        <div class="co__empty-body">
          <span class="co__empty-art" dangerouslySetInnerHTML={{ __html: sticker('tamagotchi') }} />
          <h2>seu carrinho está vazio</h2>
          <p>O assistente precisa de pelo menos uma peça pra começar a instalação.</p>
          <div class="co__done-cta"><a href="/loja" class="btn">escolher peças</a><a href="/provador" class="btn btn--lilac">montar um look</a></div>
        </div>
      </div>
    );
  }

  const inp = (k: keyof Data, extra: Record<string, any> = {}) => ({
    id: `co-${k}`,
    class: 'input',
    value: d[k] as string,
    onInput: (e: Event) => set(k, (e.target as HTMLInputElement).value as any),
    onBlur: () => { const e = validate(step); if (e[k]) setErr((x) => ({ ...x, [k]: e[k] })); },
    'aria-invalid': !!err[k],
    'aria-describedby': err[k] ? `co-${k}-e` : undefined,
    ...extra,
  });

  return (
    <div class="co" id="co-top">
      <div class="co__wizard win win--hard">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('disc', 16) }} />
          <span class="win__title">Assistente de compra da Miguxa · etapa {step + 1} de 3</span>
        </div>
        <div class="co__body">
          <div class="co__banner" aria-hidden="true">
            <span dangerouslySetInnerHTML={{ __html: sticker('star-lilac') }} />
            <p>bem-vinda(o) ao assistente de compra</p>
          </div>
          <div class="co__main">
            <ol class="co__steps" aria-label="etapas">
              {STEPS.map((s, i) => (
                <li key={s} class={i === step ? 'is-now' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                  <span>{i < step ? '✓' : i + 1}</span>{s}
                </li>
              ))}
            </ol>

            {step === 0 && (
              <div class="co__form">
                <h2 class="co__h">quem recebe e onde</h2>
                <div class="co__grid2">
                  <Field id="co-nome" label="nome completo" error={err.nome}><input {...inp('nome', { autocomplete: 'name' })} /></Field>
                  <Field id="co-email" label="e-mail" error={err.email} hint="pra mandar a confirmação"><input {...inp('email', { type: 'email', autocomplete: 'email', 'aria-describedby': err.email ? 'co-email-e' : 'co-email-h' })} /></Field>
                  <Field id="co-tel" label="celular (opcional)" error={err.tel}><input {...inp('tel', { type: 'tel', autocomplete: 'tel', placeholder: '(11) 91234-5678' })} /></Field>
                  <Field id="co-cep" label="CEP" error={err.cep} hint={cepState === 'loading' ? 'procurando endereço…' : cepState === 'ok' ? 'endereço encontrado ✓' : cepState === 'fail' ? 'não deu pra buscar: preenche na mão' : 'o endereço preenche sozinho'}>
                    <input {...inp('cep', { inputMode: 'numeric', autocomplete: 'postal-code', placeholder: '00000-000', maxLength: 9, 'aria-describedby': err.cep ? 'co-cep-e' : 'co-cep-h',
                      onInput: (e: Event) => { const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 8); set('cep', v.length > 5 ? `${v.slice(0, 5)}-${v.slice(5)}` : v); } })} />
                  </Field>
                </div>
                <div class="co__grid-addr">
                  <Field id="co-rua" label="rua" error={err.rua} class="co__rua"><input {...inp('rua', { autocomplete: 'address-line1' })} /></Field>
                  <Field id="co-numero" label="número" error={err.numero}><input {...inp('numero', { inputMode: 'numeric' })} /></Field>
                  <Field id="co-comp" label="complemento" ><input {...inp('comp', { autocomplete: 'address-line2', placeholder: 'apto, bloco…' })} /></Field>
                  <Field id="co-bairro" label="bairro" error={err.bairro}><input {...inp('bairro')} /></Field>
                  <Field id="co-cidade" label="cidade" error={err.cidade}><input {...inp('cidade', { autocomplete: 'address-level2' })} /></Field>
                  <Field id="co-uf" label="UF" error={err.uf}>
                    <select {...inp('uf', { onChange: (e: Event) => set('uf', (e.target as HTMLSelectElement).value) })}>
                      <option value="">--</option>
                      {UFS.map((u) => <option value={u} key={u}>{u}</option>)}
                    </select>
                  </Field>
                </div>
                <fieldset class="co__options">
                  <legend>frete</legend>
                  <label class={`co__opt ${d.frete === 'pac' ? 'is-on' : ''}`}>
                    <input type="radio" name="frete" checked={d.frete === 'pac'} onChange={() => set('frete', 'pac')} />
                    <span><b>PAC</b><small>{region <= 3 ? '4 a 7' : '6 a 10'} dias úteis</small></span>
                    <strong>{pacPrice === 0 ? 'grátis' : brl(pacPrice)}</strong>
                  </label>
                  <label class={`co__opt ${d.frete === 'sedex' ? 'is-on' : ''}`}>
                    <input type="radio" name="frete" checked={d.frete === 'sedex'} onChange={() => set('frete', 'sedex')} />
                    <span><b>Sedex</b><small>{region <= 3 ? '1 a 3' : '3 a 5'} dias úteis</small></span>
                    <strong>{brl(sedexPrice)}</strong>
                  </label>
                </fieldset>
              </div>
            )}

            {step === 1 && (
              <div class="co__form">
                <h2 class="co__h">como você quer pagar</h2>
                <fieldset class="co__options co__options--pay">
                  <legend class="sr-only">forma de pagamento</legend>
                  <label class={`co__opt ${d.pag === 'pix' ? 'is-on' : ''}`}>
                    <input type="radio" name="pag" checked={d.pag === 'pix'} onChange={() => set('pag', 'pix')} />
                    <span><b>Pix</b><small>5% de desconto, aprovação na hora</small></span>
                    <strong>{brl(pix(after + shipping))}</strong>
                  </label>
                  <label class={`co__opt ${d.pag === 'boleto' ? 'is-on' : ''}`}>
                    <input type="radio" name="pag" checked={d.pag === 'boleto'} onChange={() => set('pag', 'boleto')} />
                    <span><b>boleto</b><small>compensa em até 2 dias úteis</small></span>
                    <strong>{brl(after + shipping)}</strong>
                  </label>
                  <label class={`co__opt ${d.pag === 'cartao' ? 'is-on' : ''}`}>
                    <input type="radio" name="pag" checked={d.pag === 'cartao'} onChange={() => set('pag', 'cartao')} />
                    <span><b>cartão de crédito</b><small>até 3x sem juros acima de R$ 90</small></span>
                    <strong>{brl(after + shipping)}</strong>
                  </label>
                </fieldset>
                {d.pag === 'cartao' && (
                  <div class="co__card">
                    <Field id="co-parcelas" label="parcelas">
                      <select id="co-parcelas" class="input" value={d.parcelas} onChange={(e) => set('parcelas', (e.target as HTMLSelectElement).value)}>
                        {[1, 2, 3].filter((n) => n === 1 || after + shipping >= 90).map((n) => <option value={String(n)} key={n}>{n}x de {brl((after + shipping) / n)} sem juros</option>)}
                      </select>
                    </Field>
                    <p class="co__safe"><span class="co__safe-icon" dangerouslySetInnerHTML={{ __html: pixel('smile', 16) }} /><span>Nesta demonstração a gente <b>não pede dados de cartão</b>. Numa loja real, eles iriam direto pro gateway de pagamento.</span></p>
                  </div>
                )}
                {d.pag === 'boleto' && <p class="co__safe">O boleto (de mentirinha) apareceria na tela final e no seu e-mail.</p>}
              </div>
            )}

            {step === 2 && (
              <div class="co__form">
                <h2 class="co__h">confere tudo antes de concluir</h2>
                <dl class="co__review">
                  <div><dt>entrega</dt><dd>{d.nome}<br />{d.rua}, {d.numero}{d.comp ? ` · ${d.comp}` : ''}<br />{d.bairro} · {d.cidade}/{d.uf} · {d.cep}</dd><button type="button" class="link" onClick={() => setStep(0)}>alterar</button></div>
                  <div><dt>frete</dt><dd>{d.frete === 'pac' ? 'PAC' : 'Sedex'} · {shipping === 0 ? 'grátis' : brl(shipping)}</dd><button type="button" class="link" onClick={() => setStep(0)}>alterar</button></div>
                  <div><dt>pagamento</dt><dd>{d.pag === 'pix' ? 'Pix (5% off)' : d.pag === 'boleto' ? 'boleto' : `cartão em ${d.parcelas}x`}</dd><button type="button" class="link" onClick={() => setStep(1)}>alterar</button></div>
                </dl>
                <label class={`co__accept ${err.aceite ? 'has-error' : ''}`}>
                  <input id="co-aceite" type="checkbox" checked={d.aceite} onChange={(e) => set('aceite', (e.target as HTMLInputElement).checked)} aria-invalid={!!err.aceite} aria-describedby={err.aceite ? 'co-aceite-e' : undefined} />
                  <span class="fp__box" aria-hidden="true" />
                  <span>entendi que a Miguxa é uma loja fictícia e que nenhum pagamento vai ser cobrado</span>
                </label>
                {err.aceite && <p id="co-aceite-e" class="field__error">{err.aceite}</p>}
              </div>
            )}
          </div>
        </div>
        <div class="co__foot">
          <a href="/loja" class="link co__cancel">cancelar</a>
          <div class="co__nav">
            <button type="button" class="xbtn" onClick={() => setStep(step - 1)} disabled={step === 0}>&lt; voltar</button>
            <button type="button" class="xbtn xbtn--primary co__next" onClick={next}>{step < 2 ? 'avançar >' : 'concluir pedido'}</button>
          </div>
        </div>
      </div>

      <aside class="co__sum win win--butter" aria-label="resumo do pedido">
        <div class="win__bar"><span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('bag', 16) }} /><span class="win__title">resumo ({lines.reduce((s, l) => s + l.qty, 0)} itens)</span></div>
        <div class="co__sum-body">
          <ul class="co__items">
            {lines.map((l) => (
              <li key={l.key}>
                <img src={l.p.thumb} alt="" width={48} height={60} style={{ objectPosition: l.p.imgPos }} />
                <span><b>{l.p.name}</b><small>tam. {l.size} · {l.qty}x</small></span>
                <strong>{brl(l.p.price * l.qty)}</strong>
              </li>
            ))}
          </ul>
          {coupon ? (
            <p class="cart__coupon-ok">cupom <b>{coupon}</b> (−{COUPONS[coupon]?.pct}%)</p>
          ) : (
            <div class="cart__coupon">
              <label class="sr-only" for="co-cupom">cupom</label>
              <input id="co-cupom" class="input" placeholder="cupom" value={code} onInput={(e) => { setCode((e.target as HTMLInputElement).value); setCodeErr(''); }} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), applyCoupon())} aria-invalid={!!codeErr} />
              <button type="button" class="xbtn" onClick={applyCoupon}>aplicar</button>
              {codeErr && <p class="field__error">{codeErr}</p>}
            </div>
          )}
          <dl class="cart__totals">
            <div><dt>subtotal</dt><dd>{brl(subtotal)}</dd></div>
            {discount > 0 && <div><dt>cupom</dt><dd>−{brl(discount)}</dd></div>}
            <div><dt>frete</dt><dd>{step === 0 && d.cep.replace(/\D/g, '').length < 8 ? 'informe o CEP' : shipping === 0 ? 'grátis' : brl(shipping)}</dd></div>
            {pixOff > 0 && <div><dt>Pix −5%</dt><dd>−{brl(pixOff)}</dd></div>}
            <div class="cart__total"><dt>total</dt><dd>{brl(total)}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
