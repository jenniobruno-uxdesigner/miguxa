import { useEffect, useState } from 'preact/hooks';
import { pixel, sticker } from '../lib/art';

/** "miguxa_oficial acabou de entrar" → mensagem com cupom → chamar atenção */
export default function MsnPopup() {
  const [stage, setStage] = useState<'hidden' | 'online' | 'chat'>('hidden');
  const [nudge, setNudge] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('miguxa:msn')) return;
    const t = setTimeout(() => {
      if (document.querySelector('.cart.is-open, .boot')) return;
      setStage('online');
      sessionStorage.setItem('miguxa:msn', '1');
    }, 16000);
    return () => clearTimeout(t);
  }, []);

  const openChat = () => {
    setStage('chat');
    const reduced = document.documentElement.dataset.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setTimeout(() => setNudge(true), 900);
      setTimeout(() => setNudge(false), 1500);
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText('XOXO10'); } catch { /* sem permissão: o código continua visível */ }
    setCopied(true);
  };

  if (stage === 'hidden') return null;

  if (stage === 'online') {
    return (
      <div class="msn-toast win win--mint win-pop" role="status">
        <button type="button" class="msn-toast__main" onClick={openChat}>
          <span dangerouslySetInnerHTML={{ __html: pixel('msn', 28) }} />
          <span><b>miguxa_oficial</b> acabou de entrar.<small>clica pra ver a mensagem</small></span>
        </button>
        <button type="button" class="win__btn win__btn--close msn-toast__x" aria-label="dispensar aviso" onClick={() => setStage('hidden')}>
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg>
        </button>
      </div>
    );
  }

  return (
    <section class={`msn win win--mint win--hard win-pop ${nudge ? 'is-nudge' : ''}`} aria-label="conversa do MSN com a miguxa" role="dialog">
      <div class="win__bar">
        <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('msn', 16) }} />
        <span class="win__title">miguxa_oficial ✦ conversa</span>
        <span class="win__ctrls">
          <button type="button" class="win__btn win__btn--close" aria-label="fechar conversa" onClick={() => setStage('hidden')}>
            <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg>
          </button>
        </span>
      </div>
      <div class="msn__body">
        <div class="msn__who">
          <span class="msn__avatar" dangerouslySetInnerHTML={{ __html: sticker('heart') }} />
          <p><b>miguxa_oficial</b> <small>(✿ garimpando peças novas ✿)</small></p>
        </div>
        <div class="msn__log">
          <p><b>miguxa_oficial diz:</b><br />oiiii! tudo bem? ^^</p>
          <p><b>miguxa_oficial diz:</b><br />vi q vc tá olhando a loja :P usa o cupom abaixo e ganha 10% na 1ª compra</p>
          {nudge || stage === 'chat' ? <p class="msn__nudge">miguxa_oficial chamou sua atenção!</p> : null}
        </div>
        <div class="msn__coupon">
          <code>XOXO10</code>
          <button type="button" class="btn btn--sm" onClick={copy}>{copied ? 'copiado ✓' : 'copiar cupom'}</button>
        </div>
        <p class="msn__hint">cola no carrinho ou no checkout. válido pra toda a loja.</p>
      </div>
    </section>
  );
}
