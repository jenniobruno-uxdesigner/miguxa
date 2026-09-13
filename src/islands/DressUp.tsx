import { useEffect, useMemo, useState } from 'preact/hooks';
import type { LiteProduct } from '../data/products';
import { addToCart } from '../stores/cart';
import { brl, FREE_SHIPPING, pix } from '../lib/format';
import { pixel } from '../lib/art';
import { Doll, HAIR_COLORS, HAIR_STYLES, PRESETS, SKINS, SLOTS, WARDROBE, type Look, type Slot } from './doll';

const STAGES = [
  { id: 'quarto', label: 'quarto' },
  { id: 'praia', label: 'praia' },
  { id: 'balada', label: 'balada' },
];

const START: Look = PRESETS[0].look;
const encode = (l: Look) => [l.skin, l.hair, l.hairColor, ...SLOTS.map((s) => l.outfit[s.id] ?? '-')].join('.');
const decode = (s: string): Look | null => {
  const p = s.split('.');
  if (p.length !== 3 + SLOTS.length) return null;
  const outfit: Look['outfit'] = {};
  SLOTS.forEach((sl, i) => {
    const v = p[3 + i];
    if (v !== '-' && WARDROBE[sl.id].some((w) => w.id === v)) outfit[sl.id] = v;
  });
  return { skin: Math.min(4, +p[0] || 0), hair: HAIR_STYLES.some((h) => h.id === p[1]) ? p[1] : 'liso', hairColor: Math.min(4, +p[2] || 0), outfit };
};
const defaultSize = (sizes: string[]) => (sizes.length === 1 ? sizes[0] : sizes.includes('M') ? 'M' : sizes.includes('38') ? '38' : sizes.includes('36') ? '36' : sizes[Math.floor(sizes.length / 2)]);

export default function DressUp({ catalog }: { catalog: LiteProduct[] }) {
  const [look, setLook] = useState<Look>(START);
  const [slot, setSlot] = useState<Slot>('blusa');
  const [stage, setStage] = useState('quarto');
  const [saved, setSaved] = useState<{ name: string; code: string }[]>([]);
  const [checkout, setCheckout] = useState(false);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [flash, setFlash] = useState('');
  const [bump, setBump] = useState(0);

  useEffect(() => {
    const m = /l=([^&]+)/.exec(location.hash);
    const fromUrl = m && decode(decodeURIComponent(m[1]));
    if (fromUrl) setLook(fromUrl);
    try { setSaved(JSON.parse(localStorage.getItem('miguxa:looks') || '[]')); } catch { /* sem storage */ }
  }, []);

  const pieces = useMemo(
    () =>
      SLOTS.flatMap((s) => {
        const id = look.outfit[s.id];
        const w = id && WARDROBE[s.id].find((x) => x.id === id);
        const p = w && catalog.find((c) => c.slug === w.slug);
        return p ? [{ slot: s, p }] : [];
      }),
    [look, catalog],
  );
  const total = pieces.reduce((s, x) => s + x.p.price, 0);

  const say = (t: string) => { setFlash(t); setTimeout(() => setFlash(''), 2600); };
  const wear = (s: Slot, id: string | null) => { setLook({ ...look, outfit: { ...look.outfit, [s]: id } }); setBump((b) => b + 1); };
  const random = () => {
    const outfit: Look['outfit'] = {};
    SLOTS.forEach((s) => {
      const pool = WARDROBE[s.id];
      const chance = s.id === 'blusa' || s.id === 'baixo' || s.id === 'pes' ? 1 : 0.55;
      if (Math.random() < chance) outfit[s.id] = pool[Math.floor(Math.random() * pool.length)].id;
    });
    setLook({ skin: Math.floor(Math.random() * SKINS.length), hair: HAIR_STYLES[Math.floor(Math.random() * 3)].id, hairColor: Math.floor(Math.random() * HAIR_COLORS.length), outfit });
    setBump((b) => b + 1);
  };
  const save = () => {
    const code = encode(look);
    const next = [{ name: `look ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`, code }, ...saved.filter((s) => s.code !== code)].slice(0, 6);
    setSaved(next);
    try { localStorage.setItem('miguxa:looks', JSON.stringify(next)); } catch { /* sem storage */ }
    say('look salvo no seu fotolog ✓');
  };
  const share = async () => {
    const url = `${location.origin}/provador#l=${encodeURIComponent(encode(look))}`;
    history.replaceState(history.state, '', `#l=${encodeURIComponent(encode(look))}`);
    try { await navigator.clipboard.writeText(url); say('link do look copiado ✓'); } catch { say('copia o link da barra de endereço :)'); }
  };
  const openCheckout = () => {
    const s: Record<string, string> = {};
    pieces.forEach(({ p }) => { s[p.slug] = sizes[p.slug] ?? defaultSize(p.sizes); });
    setSizes(s);
    setCheckout(true);
  };
  const takeAll = () => {
    addToCart(pieces.map(({ p }) => ({ slug: p.slug, size: sizes[p.slug] ?? defaultSize(p.sizes), name: p.name })));
    setCheckout(false);
  };

  const current = WARDROBE[slot];
  const slotMeta = SLOTS.find((s) => s.id === slot)!;

  return (
    <div class="du">
      <section class="du__stage win win--hard" aria-label="boneca">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('dress', 16) }} />
          <span class="win__title">provador_miguxa.exe</span>
        </div>
        <div class={`du__scene du__scene--${stage}`}>
          <div class="du__doll" key={bump}>
            <Doll look={look} title={`boneca vestindo: ${pieces.map((x) => x.p.name).join(', ') || 'só a roupa de baixo'}`} />
          </div>
          <div class="du__scenes" role="radiogroup" aria-label="cenário">
            {STAGES.map((s) => (
              <button type="button" role="radio" aria-checked={stage === s.id} class="xbtn" onClick={() => setStage(s.id)} key={s.id}>{s.label}</button>
            ))}
          </div>
        </div>
        <div class="du__actions">
          <button type="button" class="xbtn" onClick={random}>sortear look</button>
          <button type="button" class="xbtn" onClick={() => setLook({ ...look, outfit: {} })}>tirar tudo</button>
          <button type="button" class="xbtn" onClick={save}>salvar no fotolog</button>
          <button type="button" class="xbtn" onClick={share}>copiar link</button>
        </div>
        <p class="du__flash" role="status" aria-live="polite">{flash}</p>
      </section>

      <section class="du__wardrobe win win--lilac" aria-labelledby="wardrobe-title">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('folder', 16) }} />
          <span class="win__title" id="wardrobe-title">guarda-roupa</span>
        </div>
        <div class="du__tabs" role="tablist" aria-label="partes do look">
          {SLOTS.map((s) => (
            <button type="button" role="tab" key={s.id} aria-selected={slot === s.id} aria-controls="du-panel" onClick={() => setSlot(s.id)}>
              {s.label}
              {look.outfit[s.id] && <i aria-label="(vestindo)">✦</i>}
            </button>
          ))}
        </div>
        <div id="du-panel" role="tabpanel" class="du__panel">
          <div class="du__opts" role="radiogroup" aria-label={`escolher ${slotMeta.label}`}>
            <button type="button" role="radio" aria-checked={!look.outfit[slot]} class="du__opt du__opt--none" onClick={() => wear(slot, null)}>
              <span class="du__opt-img">∅</span>
              <span class="du__opt-name">sem {slotMeta.label}</span>
            </button>
            {current.map((w) => {
              const p = catalog.find((c) => c.slug === w.slug)!;
              const on = look.outfit[slot] === w.id;
              return (
                <button type="button" role="radio" aria-checked={on} class="du__opt" onClick={() => wear(slot, w.id)} key={w.id}>
                  <span class="du__opt-img"><img src={p.thumb} alt="" loading="lazy" width={120} height={150} style={{ objectPosition: p.imgPos }} /></span>
                  <span class="du__opt-name">{w.label}</span>
                  <span class="du__opt-price">{brl(p.price)}</span>
                </button>
              );
            })}
          </div>

          <div class="du__body">
            <div>
              <p class="label">tom de pele</p>
              <div class="du__swatches" role="radiogroup" aria-label="tom de pele">
                {SKINS.map((c, i) => (
                  <button type="button" role="radio" aria-checked={look.skin === i} aria-label={`tom de pele ${i + 1}`} style={{ background: c }} onClick={() => setLook({ ...look, skin: i })} key={c} />
                ))}
              </div>
            </div>
            <div>
              <p class="label">cabelo</p>
              <div class="du__hair" role="radiogroup" aria-label="estilo de cabelo">
                {HAIR_STYLES.map((h) => (
                  <button type="button" role="radio" aria-checked={look.hair === h.id} class="chip" onClick={() => setLook({ ...look, hair: h.id })} key={h.id}>{h.label}</button>
                ))}
              </div>
              <div class="du__swatches" role="radiogroup" aria-label="cor do cabelo">
                {HAIR_COLORS.map((h, i) => (
                  <button type="button" role="radio" aria-checked={look.hairColor === i} aria-label={`cabelo ${h.label}`} title={h.label} style={{ background: h.c }} onClick={() => setLook({ ...look, hairColor: i })} key={h.c} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside class="du__sum win win--butter win--hard" aria-labelledby="sum-title">
        <div class="win__bar">
          <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('bag', 16) }} />
          <span class="win__title" id="sum-title">look atual ({pieces.length} {pieces.length === 1 ? 'peça' : 'peças'})</span>
        </div>
        <div class="du__sum-body">
          {!checkout ? (
            <>
              {pieces.length === 0 ? (
                <p class="du__empty">A boneca tá só de roupa de baixo. Escolhe uma blusinha no guarda-roupa pra começar ✦</p>
              ) : (
                <ul class="du__list">
                  {pieces.map(({ slot: s, p }) => (
                    <li key={p.slug}>
                      <span class="du__list-slot">{s.label}</span>
                      <a href={`/produto/${p.slug}`} class="du__list-name">{p.name}</a>
                      <span class="du__list-price">{brl(p.price)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <dl class="du__total">
                <div><dt>total do look</dt><dd>{brl(total)}</dd></div>
                <div class="du__pix"><dt>no Pix</dt><dd>{brl(pix(total))}</dd></div>
              </dl>
              <div class="progress-blocks progress-blocks--pink" aria-hidden="true"><span style={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} /></div>
              <p class="du__ship">{total >= FREE_SHIPPING ? 'esse look já tem frete grátis \\o/' : `faltam ${brl(FREE_SHIPPING - total)} pro frete grátis`}</p>
              <button type="button" class="btn btn--block" disabled={!pieces.length} onClick={openCheckout}>levar o look todo →</button>

              <p class="label du__presets-title">looks prontos</p>
              <div class="du__presets">
                {PRESETS.map((p) => (
                  <button type="button" class="chip" onClick={() => { setLook(p.look); setBump((b) => b + 1); }} key={p.name}>{p.name}</button>
                ))}
              </div>
            </>
          ) : (
            <div class="du__confirm">
              <p class="du__confirm-title">quase lá! escolhe os tamanhos:</p>
              <ul class="du__sizes">
                {pieces.map(({ p }) => (
                  <li key={p.slug}>
                    <label for={`sz-${p.slug}`}>{p.name}</label>
                    {p.sizes.length === 1 ? (
                      <span class="du__single">{p.sizes[0]}</span>
                    ) : (
                      <select id={`sz-${p.slug}`} class="input" value={sizes[p.slug]} onChange={(e) => setSizes({ ...sizes, [p.slug]: (e.target as HTMLSelectElement).value })}>
                        {p.sizes.map((s) => <option value={s} key={s}>{s}</option>)}
                      </select>
                    )}
                  </li>
                ))}
              </ul>
              <a href="/sobre#tamanhos" class="link du__guide" target="_blank" rel="noopener">não sei meu tamanho (abre em nova aba)</a>
              <div class="du__confirm-actions">
                <button type="button" class="xbtn" onClick={() => setCheckout(false)}>voltar</button>
                <button type="button" class="btn btn--sm" onClick={takeAll} data-autofocus>adicionar {pieces.length} {pieces.length === 1 ? 'peça' : 'peças'} · {brl(total)}</button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {!checkout && pieces.length > 0 && (
        <div class="du__mbar">
          <p>{pieces.length} {pieces.length === 1 ? 'peça' : 'peças'} no look<b>{brl(total)}</b></p>
          <button type="button" class="btn btn--sm" onClick={() => { openCheckout(); document.querySelector('.du__sum')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>levar o look →</button>
        </div>
      )}

      <section class="du__saved" aria-labelledby="saved-title">
        <h2 id="saved-title" class="du__saved-title">meus looks salvos <small>(ficam só neste navegador)</small></h2>
        {saved.length === 0 ? (
          <p class="du__saved-empty">Nada salvo ainda. Monta um look e aperta <b>salvar no fotolog</b>.</p>
        ) : (
          <ul class="du__saved-list">
            {saved.map((s, i) => {
              const l = decode(s.code);
              if (!l) return null;
              return (
                <li key={s.code} class="polaroid" style={{ rotate: `${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg` }}>
                  <button type="button" class="du__saved-load" onClick={() => { setLook(l); setBump((b) => b + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label={`vestir ${s.name}`}>
                    <Doll look={l} title={s.name} />
                  </button>
                  <span class="du__saved-cap">{s.name}</span>
                  <button type="button" class="du__saved-del" aria-label={`apagar ${s.name}`} onClick={() => { const n = saved.filter((x) => x.code !== s.code); setSaved(n); try { localStorage.setItem('miguxa:looks', JSON.stringify(n)); } catch { /* sem storage */ } }}>×</button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
