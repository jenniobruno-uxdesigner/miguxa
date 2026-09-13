import { useEffect, useState } from 'preact/hooks';
import { sticker } from '../lib/art';

const LOG = [
  'discando para o provedor…',
  'conectando a 56.000 bps',
  'verificando nome de usuário e senha…',
  'registrando seu computador na rede…',
  'abrindo miguxa.exe ✦',
];

export default function BootScreen() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const start = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    if (reduced) { sessionStorage.setItem('miguxa:boot', '1'); return; }
    setStep(0);
    setLeaving(false);
    setShow(true);
  };

  useEffect(() => {
    if (!sessionStorage.getItem('miguxa:boot')) start();
    const again = () => start();
    document.addEventListener('miguxa:boot', again);
    return () => document.removeEventListener('miguxa:boot', again);
  }, []);

  useEffect(() => {
    if (!show) return;
    if (step < LOG.length) {
      const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 420 : 520);
      return () => clearTimeout(t);
    }
    const t = setTimeout(done, 380);
    return () => clearTimeout(t);
  }, [show, step]);

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') done(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show]);

  function done() {
    sessionStorage.setItem('miguxa:boot', '1');
    setLeaving(true);
    setTimeout(() => setShow(false), 380);
  }

  if (!show) return null;
  const pct = Math.round((step / LOG.length) * 100);
  return (
    <div class={`boot ${leaving ? 'is-leaving' : ''}`} role="dialog" aria-modal="true" aria-label="conectando à miguxa">
      <div class="boot__center">
        <div class="boot__logo">
          <span class="bubble" data-text="miguxa">miguxa</span>
          <span class="boot__star" dangerouslySetInnerHTML={{ __html: sticker('star-lilac') }} />
        </div>
        <p class="boot__sub">edição discada ✦ versão 2002</p>
        <div class="boot__bar" aria-hidden="true"><span /><span /><span /></div>
        <ul class="boot__log" aria-live="polite">
          {LOG.slice(0, step).map((l, i) => <li key={i}><span aria-hidden="true">{i === step - 1 && step < LOG.length ? '›' : '✓'}</span> {l}</li>)}
        </ul>
        <div class="boot__meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="progresso da conexão"><span style={{ width: `${pct}%` }} /></div>
        <button type="button" class="xbtn boot__skip" onClick={done} autoFocus>pular conexão</button>
      </div>
      <span class="boot__deco boot__deco--1" dangerouslySetInnerHTML={{ __html: sticker('butterfly') }} />
      <span class="boot__deco boot__deco--2" dangerouslySetInnerHTML={{ __html: sticker('cd') }} />
      <span class="boot__deco boot__deco--3" dangerouslySetInnerHTML={{ __html: sticker('sparkle') }} />
    </div>
  );
}
