import { useRef, useState } from 'preact/hooks';
import { pixel, sticker } from '../lib/art';
import { useReducedMotion } from './hooks';

const TOPICS = [
  { id: 'duvida', who: 'miguxa_oficial', status: 'online', label: 'dúvida sobre peça ou tamanho' },
  { id: 'pedido', who: 'atendimento_pedidos', status: 'ocupado', label: 'meu pedido' },
  { id: 'troca', who: 'trocas_e_devolucoes', status: 'ausente', label: 'troca ou devolução' },
  { id: 'parceria', who: 'parcerias_e_garimpo', status: 'online', label: 'vender peças / parceria' },
];
const EMOTES = [':)', ':P', 'xD', '<3', '^^', '¬¬', '\\o/', ':O'];
type Errors = Partial<Record<'nome' | 'email' | 'msg' | 'pedido', string>>;

export default function ContactMsn() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [pedido, setPedido] = useState('');
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'typing' | 'done'>('idle');
  const [nudge, setNudge] = useState(false);
  const [log, setLog] = useState<{ who: string; text: string; me?: boolean }[]>([]);
  const reduced = useReducedMotion();
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const validate = (): Errors => {
    const e: Errors = {};
    if (nome.trim().length < 2) e.nome = 'como a gente te chama?';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = email ? 'confere o e-mail: falta o @ ou o ponto' : 'precisa do e-mail pra gente responder';
    if (topic.id === 'pedido' && !/^MGX-?\d{4,}$/i.test(pedido.trim())) e.pedido = 'o número do pedido começa com MGX (ex.: MGX-2026)';
    if (msg.trim().length < 10) e.msg = 'conta um pouquinho mais (mínimo 10 letras)';
    return e;
  };

  const blur = (field: keyof Errors) => {
    const e = validate();
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  };

  const send = (ev: Event) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`ct-${first}`)?.focus(); return; }
    setLog([...log, { who: nome.trim(), text: msg.trim(), me: true }]);
    setState('sending');
    setTimeout(() => setState('typing'), 700);
    setTimeout(() => {
      setLog((l) => [...l, { who: topic.who, text: `oiii ${nome.trim().split(' ')[0]}! recebemos sua mensagem sobre "${topic.label}". a resposta chegaria em ${email.trim()} em até 1 dia útil ^^` }]);
      setState('done');
    }, 2300);
  };

  const reset = () => { setMsg(''); setPedido(''); setState('idle'); setErrors({}); };

  const doNudge = () => {
    if (reduced) return;
    setNudge(true);
    setTimeout(() => setNudge(false), 520);
  };

  return (
    <div class={`ct win win--mint win--hard ${nudge ? 'is-nudge' : ''}`}>
      <div class="win__bar">
        <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('msn', 16) }} />
        <span class="win__title">Conversa com {topic.who}</span>
      </div>
      <div class="ct__grid">
        <aside class="ct__contacts" aria-label="com quem você quer falar">
          <p class="ct__me">
            <span class="ct__avatar" dangerouslySetInnerHTML={{ __html: sticker('smiley') }} />
            <span><b>{nome.trim() || 'você'}</b><small>(online) ✦ digitando um recado</small></span>
          </p>
          <p class="label">contatos</p>
          <div role="radiogroup" aria-label="assunto" class="ct__list">
            {TOPICS.map((t) => (
              <button type="button" role="radio" aria-checked={topic.id === t.id} key={t.id} onClick={() => { setTopic(t); setErrors({}); }}>
                <i class={`ct__status ct__status--${t.status}`} aria-hidden="true" />
                <span><b>{t.who}</b><small>{t.label} · {t.status}</small></span>
              </button>
            ))}
          </div>
          <p class="ct__note">Loja fictícia: o formulário funciona, valida e responde, mas nenhuma mensagem sai do seu navegador.</p>
        </aside>

        <section class="ct__chat" aria-label="conversa">
          <div class="ct__log" aria-live="polite">
            <p class="ct__sys">{topic.who} está {topic.status}. {topic.status !== 'online' ? 'Deixa sua mensagem que respondem assim que voltarem.' : 'Pode mandar!'}</p>
            {log.map((m, i) => (
              <p class={`ct__msg ${m.me ? 'is-me' : ''}`} key={i}><b>{m.who} diz:</b><br />{m.text}</p>
            ))}
            {state === 'typing' && <p class="ct__typing">{topic.who} está digitando<span>.</span><span>.</span><span>.</span></p>}
          </div>

          {state === 'done' ? (
            <div class="ct__done" role="status">
              <p><b>mensagem entregue ✓</b></p>
              <button type="button" class="xbtn xbtn--primary" onClick={reset}>mandar outra mensagem</button>
            </div>
          ) : (
            <form class="ct__form" onSubmit={send} noValidate>
              <div class="ct__row">
                <div class="field">
                  <label for="ct-nome">seu nome</label>
                  <input id="ct-nome" class="input" autocomplete="name" value={nome} onInput={(e) => setNome((e.target as HTMLInputElement).value)} onBlur={() => blur('nome')} aria-invalid={!!errors.nome} aria-describedby={errors.nome ? 'ct-nome-e' : undefined} disabled={state !== 'idle'} />
                  {errors.nome && <p id="ct-nome-e" class="field__error">{errors.nome}</p>}
                </div>
                <div class="field">
                  <label for="ct-email">e-mail</label>
                  <input id="ct-email" type="email" class="input" autocomplete="email" value={email} onInput={(e) => setEmail((e.target as HTMLInputElement).value)} onBlur={() => blur('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'ct-email-e' : undefined} disabled={state !== 'idle'} />
                  {errors.email && <p id="ct-email-e" class="field__error">{errors.email}</p>}
                </div>
              </div>
              {topic.id === 'pedido' && (
                <div class="field">
                  <label for="ct-pedido">número do pedido</label>
                  <input id="ct-pedido" class="input" placeholder="MGX-2026" value={pedido} onInput={(e) => setPedido((e.target as HTMLInputElement).value)} onBlur={() => blur('pedido')} aria-invalid={!!errors.pedido} aria-describedby={errors.pedido ? 'ct-pedido-e' : 'ct-pedido-h'} disabled={state !== 'idle'} />
                  {errors.pedido ? <p id="ct-pedido-e" class="field__error">{errors.pedido}</p> : <p id="ct-pedido-h" class="field__hint">tá no e-mail de confirmação da compra</p>}
                </div>
              )}
              <div class="field">
                <label for="ct-msg">mensagem</label>
                <div class="ct__emotes" role="group" aria-label="inserir emoticon">
                  {EMOTES.map((em) => (
                    <button type="button" key={em} onClick={() => { setMsg((m) => `${m}${m && !m.endsWith(' ') ? ' ' : ''}${em} `); msgRef.current?.focus(); }} disabled={state !== 'idle'}>{em}</button>
                  ))}
                  <button type="button" class="ct__nudge" onClick={doNudge} title="chamar atenção">chamar atenção!</button>
                </div>
                <textarea id="ct-msg" ref={msgRef} class="input ct__textarea" rows={4} maxLength={500} value={msg} onInput={(e) => setMsg((e.target as HTMLTextAreaElement).value)} onBlur={() => blur('msg')} aria-invalid={!!errors.msg} aria-describedby={`ct-msg-c${errors.msg ? ' ct-msg-e' : ''}`} disabled={state !== 'idle'} />
                <div class="ct__meta">
                  {errors.msg ? <p id="ct-msg-e" class="field__error">{errors.msg}</p> : <span />}
                  <span id="ct-msg-c" class="field__hint">{msg.length}/500</span>
                </div>
              </div>
              <div class="ct__send">
                <button type="submit" class="btn" disabled={state !== 'idle'}>{state === 'sending' ? 'enviando…' : state === 'typing' ? 'enviado ✓' : 'enviar mensagem'}</button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
