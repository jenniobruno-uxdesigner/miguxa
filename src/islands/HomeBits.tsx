import { useStore } from '@nanostores/preact';
import { useEffect, useState } from 'preact/hooks';
import { $player, pause, play, tracks, trackLength, mmss } from '../lib/chiptune';
import { $playerOpen } from '../stores/ui';
import { Doll, PRESETS } from './doll';
import { useReducedMotion } from './hooks';

export function NowPlaying() {
  const st = useStore($player);
  const tr = tracks[st.index];
  return (
    <div class="np">
      <p class="np__file">{tr.file}</p>
      <p class="np__by">por miguxa · {mmss(trackLength(st.index))}</p>
      <div class={`np__eq ${st.playing ? 'is-on' : ''}`} aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => <i style={{ animationDelay: `${-i * 0.13}s` }} />)}
      </div>
      <div class="np__ctrls">
        {st.playing
          ? <button type="button" class="np__play" onClick={pause} aria-label="pausar música">❚❚</button>
          : <button type="button" class="np__play" onClick={() => play()} aria-label={`tocar ${tr.file}`}>▶</button>}
        <button type="button" class="xbtn np__open" onClick={() => $playerOpen.set(true)}>abrir winamp</button>
      </div>
    </div>
  );
}

export function Playlist() {
  const st = useStore($player);
  return (
    <ol class="pl">
      {tracks.map((t, i) => {
        const on = st.index === i;
        return (
          <li key={t.file} class={on ? 'is-on' : ''}>
            <button type="button" onClick={() => (on && st.playing ? pause() : play(i))} aria-label={on && st.playing ? `pausar ${t.file}` : `tocar ${t.file}`}>
              <span class="pl__n">{String(i + 1).padStart(2, '0')}</span>
              <span class="pl__t">{t.title.replace('miguxa · ', '')}</span>
              <span class="pl__d">{on && st.playing ? '♪♫' : mmss(trackLength(i))}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function CouponOk() {
  const [done, setDone] = useState(false);
  return (
    <div class="coupon-ok">
      <p>vc tem <b>(1) nova mensagem</b>:<br />cupom <code>XOXO10</code> = 10% off na 1ª compra</p>
      <button
        type="button"
        class="xbtn xbtn--primary"
        onClick={async () => {
          try { await navigator.clipboard.writeText('XOXO10'); } catch { /* código segue visível */ }
          setDone(true);
        }}
      >
        {done ? 'copiado ✓' : 'copiar'}
      </button>
    </div>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'loading' | 'done'>('idle');
  const [msg, setMsg] = useState('');
  const submit = (e: Event) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState('error');
      setMsg(email ? 'esse e-mail parece ter um errinho. confere o @ e o ponto?' : 'coloca seu e-mail pra entrar no clube :)');
      return;
    }
    setState('loading');
    setTimeout(() => setState('done'), 1100);
  };
  if (state === 'done') {
    return (
      <div class="nl__done" role="status">
        <p class="nl__done-title">vc tá na lista! \o/</p>
        <p>O primeiro e-mail sairia na sexta, junto com o drop. <small>(simulação: nenhum e-mail foi cadastrado de verdade)</small></p>
        <button type="button" class="link" onClick={() => { setEmail(''); setState('idle'); }}>cadastrar outro e-mail</button>
      </div>
    );
  }
  return (
    <form class="nl" onSubmit={submit} noValidate>
      <label for="nl-email" class="label">seu melhor e-mail (o do MSN serve)</label>
      <div class="nl__row">
        <input
          id="nl-email"
          type="email"
          class="input"
          placeholder="vc@exemplo.com"
          value={email}
          autocomplete="email"
          onInput={(e) => { setEmail((e.target as HTMLInputElement).value); if (state === 'error') setState('idle'); }}
          aria-invalid={state === 'error'}
          aria-describedby={state === 'error' ? 'nl-err' : 'nl-hint'}
          disabled={state === 'loading'}
        />
        <button type="submit" class="btn btn--sm" disabled={state === 'loading'}>{state === 'loading' ? 'enviando…' : 'entrar'}</button>
      </div>
      {state === 'error'
        ? <p id="nl-err" class="field__error" role="alert">{msg}</p>
        : <p id="nl-hint" class="field__hint">drop de sexta, cupom secreto e zero spam. sai quando quiser.</p>}
    </form>
  );
}

export function DollTeaser() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % PRESETS.length), 2400);
    return () => clearInterval(t);
  }, [paused, reduced]);
  const p = PRESETS[i];
  return (
    <div class="teaser" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div class="teaser__stage" key={i}>
        <Doll look={p.look} class="teaser__doll" title={`boneca vestindo o look ${p.name}`} />
      </div>
      <div class="teaser__bar">
        <span class="teaser__name" aria-live="polite">look {i + 1}/{PRESETS.length}: <b>{p.name}</b></span>
        <span class="teaser__btns">
          <button type="button" class="xbtn" onClick={() => setI((i - 1 + PRESETS.length) % PRESETS.length)} aria-label="look anterior">◀</button>
          <button type="button" class="xbtn" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'continuar troca de looks' : 'pausar troca de looks'}>{paused ? '▶' : '❚❚'}</button>
          <button type="button" class="xbtn" onClick={() => setI((i + 1) % PRESETS.length)} aria-label="próximo look">▶▶</button>
        </span>
      </div>
    </div>
  );
}
