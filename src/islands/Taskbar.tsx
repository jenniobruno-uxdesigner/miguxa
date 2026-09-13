import { useStore } from '@nanostores/preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { $cartOpen, $count } from '../stores/cart';
import { $motion, $playerOpen, $shutdown, $sparkles, $startOpen } from '../stores/ui';
import { $player, tracks } from '../lib/chiptune';
import { pixel, sticker } from '../lib/art';
import { useDialog, useMounted } from './hooks';

const LINKS = [
  { href: '/', label: 'início', hint: 'a área de trabalho', icon: 'home' },
  { href: '/loja', label: 'loja', hint: 'todas as peças', icon: 'star' },
  { href: '/provador', label: 'provador', hint: 'monte seu look', icon: 'dress' },
  { href: '/lookbook', label: 'lookbook', hint: 'o fotolog da miguxa', icon: 'camera' },
  { href: '/sobre', label: 'sobre & ajuda', hint: 'história, tamanhos, FAQ', icon: 'heart' },
  { href: '/contato', label: 'contato', hint: 'chama no MSN', icon: 'mail' },
];

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(t);
  }, []);
  return <span class="tb__clock">{now ? now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '--:--'}</span>;
}

function Toggle({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} class="sm__toggle" onClick={() => onChange(!on)}>
      <span class={`sm__switch ${on ? 'is-on' : ''}`} aria-hidden="true"><i /></span>
      <span><b>{label}</b><small>{hint}</small></span>
    </button>
  );
}

export default function Taskbar() {
  const open = useStore($startOpen);
  const count = useStore($count);
  const cartOpen = useStore($cartOpen);
  const playerOpen = useStore($playerOpen);
  const player = useStore($player);
  const sparkles = useStore($sparkles);
  const motion = useStore($motion);
  const shutdown = useStore($shutdown);
  const mounted = useMounted();
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useDialog(menuRef, open, () => $startOpen.set(false));

  useEffect(() => {
    document.documentElement.dataset.motion = motion;
    document.documentElement.dataset.sparkles = sparkles;
  }, [motion, sparkles]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !btnRef.current?.contains(t)) $startOpen.set(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => {
    const close = () => $startOpen.set(false);
    document.addEventListener('astro:after-swap', close);
    return () => document.removeEventListener('astro:after-swap', close);
  }, []);

  useEffect(() => {
    if (!shutdown) return;
    const back = () => $shutdown.set(false);
    const t = setTimeout(() => {
      document.addEventListener('keydown', back, { once: true });
      document.addEventListener('pointerdown', back, { once: true });
    }, 400);
    return () => { clearTimeout(t); document.removeEventListener('keydown', back); document.removeEventListener('pointerdown', back); };
  }, [shutdown]);

  const n = mounted ? count : 0;
  const path = typeof location !== 'undefined' ? location.pathname : '';

  return (
    <>
      <div class="tb" role="navigation" aria-label="barra de tarefas">
        <button
          ref={btnRef}
          type="button"
          class={`tb__start ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="menu-iniciar"
          onClick={() => $startOpen.set(!open)}
        >
          <span class="tb__start-star" dangerouslySetInnerHTML={{ __html: sticker('star') }} />
          iniciar
        </button>

        <div class="tb__quick" aria-label="atalhos">
          <a href="/" aria-label="início" dangerouslySetInnerHTML={{ __html: pixel('home', 18) }} />
          <a href="/loja" aria-label="loja" dangerouslySetInnerHTML={{ __html: pixel('star', 18) }} />
          <a href="/provador" aria-label="provador" dangerouslySetInnerHTML={{ __html: pixel('dress', 18) }} />
        </div>

        <div class="tb__tasks">
          <button type="button" class={`tb__task ${playerOpen ? 'is-active' : ''}`} aria-pressed={playerOpen} onClick={() => $playerOpen.set(!playerOpen)}>
            <span dangerouslySetInnerHTML={{ __html: pixel('music', 16) }} />
            <span class="tb__task-label">{player.playing ? `tocando: ${tracks[player.index].file}` : 'winamp da miguxa'}</span>
            {player.playing && <span class="tb__eq" aria-hidden="true"><i /><i /><i /></span>}
          </button>
          <button type="button" class={`tb__task ${cartOpen ? 'is-active' : ''}`} aria-pressed={cartOpen} onClick={() => $cartOpen.set(!cartOpen)} aria-label={`carrinho, ${n} ${n === 1 ? 'item' : 'itens'}`}>
            <span dangerouslySetInnerHTML={{ __html: pixel('bag', 16) }} />
            <span class="tb__task-label">carrinho</span>
            <span class="tb__badge" aria-hidden="true">{n}</span>
          </button>
        </div>

        <div class="tb__tray">
          <button type="button" class="tb__tray-btn" aria-pressed={sparkles === 'on'} aria-label="brilho no cursor" title="brilho no cursor" onClick={() => $sparkles.set(sparkles === 'on' ? 'off' : 'on')} dangerouslySetInnerHTML={{ __html: pixel('sparkle', 16) }} />
          <span class="tb__tray-msn" title="MSN: online" dangerouslySetInnerHTML={{ __html: pixel('msn', 16) }} />
          <Clock />
        </div>
      </div>

      <div ref={menuRef} id="menu-iniciar" class={`sm ${open ? 'is-open' : ''}`} role="dialog" aria-modal="false" aria-label="menu iniciar" hidden={!open}>
        <div class="sm__head">
          <span class="sm__avatar" dangerouslySetInnerHTML={{ __html: sticker('smiley') }} />
          <div><b>visitante</b><small>tá online ✦ status: comprando</small></div>
        </div>
        <div class="sm__cols">
          <nav class="sm__links" aria-label="páginas">
            {LINKS.map((l) => (
              <a href={l.href} aria-current={path === l.href ? 'page' : undefined} onClick={() => $startOpen.set(false)}>
                <span dangerouslySetInnerHTML={{ __html: pixel(l.icon, 26) }} />
                <span><b>{l.label}</b><small>{l.hint}</small></span>
              </a>
            ))}
          </nav>
          <div class="sm__side">
            <form action="/loja" method="get" role="search" class="sm__search">
              <label for="sm-busca" class="label">buscar peça</label>
              <div><input id="sm-busca" name="q" type="search" class="input" placeholder="ex.: saint-tropez" /><button class="xbtn" type="submit">ir</button></div>
            </form>
            <p class="sm__title">painel de controle</p>
            <Toggle label="brilho no cursor" hint="rastro de estrelinhas" on={sparkles === 'on'} onChange={(v) => $sparkles.set(v ? 'on' : 'off')} />
            <Toggle label="animações" hint="janelas que pulam e tremem" on={motion === 'on'} onChange={(v) => $motion.set(v ? 'on' : 'off')} />
            <button type="button" class="sm__action" onClick={() => { $playerOpen.set(true); $startOpen.set(false); }}>
              <span dangerouslySetInnerHTML={{ __html: pixel('music', 18) }} /> abrir o winamp
            </button>
            <button type="button" class="sm__action" onClick={() => { sessionStorage.removeItem('miguxa:boot'); document.dispatchEvent(new CustomEvent('miguxa:boot')); $startOpen.set(false); }}>
              <span dangerouslySetInnerHTML={{ __html: pixel('monitor', 18) }} /> reconectar a discada
            </button>
          </div>
        </div>
        <div class="sm__foot">
          <button type="button" class="sm__off" onClick={() => { $startOpen.set(false); $shutdown.set(true); }}>
            <span dangerouslySetInnerHTML={{ __html: pixel('power', 18) }} /> desligar
          </button>
        </div>
      </div>

      {shutdown && (
        <div class="shutdown" role="alertdialog" aria-live="assertive" aria-label="computador desligado">
          <p>Agora é seguro desligar o computador.</p>
          <small>(brincadeira: clica em qualquer lugar ou aperta uma tecla pra voltar pras compras)</small>
        </div>
      )}
    </>
  );
}
