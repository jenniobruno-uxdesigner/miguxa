/* Troca de idioma PT ⇄ EN.
   O site é escrito em português. Em EN, este script percorre o DOM e troca
   textos e atributos usando o dicionário de src/i18n/en.ts, guardando o
   original pra poder voltar. Um MutationObserver traduz o que as ilhas
   Preact renderizam depois (carrinho, checkout, provador, MSN...). */
import { EN, PATTERNS } from '../i18n/en';

type Lang = 'pt' | 'en';
const KEY = 'miguxa:lang';
const ATTRS = ['alt', 'aria-label', 'placeholder', 'title', 'data-text'];
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA']);

const cache = new Map<string, string | null>();

function translate(raw: string): string | null {
  const key = raw.replace(/\s+/g, ' ').trim();
  if (!key) return null;
  if (cache.has(key)) return cache.get(key)!;
  let out: string | null = EN[key] ?? null;
  if (out == null) {
    const t = (s: string) => translate(s) ?? s;
    for (const [re, fn] of PATTERNS) {
      const m = key.match(re);
      if (!m) continue;
      const r = fn(m, t);
      if (r && r !== key) { out = r; break; }
    }
  }
  cache.set(key, out);
  return out;
}

/** preserva espaços nas pontas (JSX costuma deixar " de " entre variáveis) */
function wrap(raw: string, tr: string) {
  const lead = raw.match(/^\s*/)![0];
  const trail = raw.match(/\s*$/)![0];
  return lead + tr + trail;
}

// texto original (PT) e texto que nós escrevemos (EN), por nó
const textOrig = new WeakMap<Text, string>();
const textMine = new WeakMap<Text, string>();
const attrOrig = new WeakMap<Element, Map<string, string>>();
const attrMine = new WeakMap<Element, Map<string, string>>();

let lang: Lang = 'pt';
let writing = false;

function skipped(el: Element | null) {
  for (let e = el; e; e = e.parentElement) {
    if (SKIP.has(e.tagName) || e.hasAttribute('data-no-i18n')) return true;
  }
  return false;
}

function doText(n: Text) {
  const cur = n.data;
  if (lang === 'en') {
    if (textMine.get(n) === cur) return;
    // texto novo vindo do Preact/Astro: ele é o original em PT
    textOrig.set(n, cur);
    const tr = translate(cur);
    if (tr != null) {
      const next = wrap(cur, tr);
      textMine.set(n, next);
      if (next !== cur) n.data = next;
    } else textMine.delete(n);
  } else {
    const o = textOrig.get(n);
    if (o != null && textMine.get(n) === cur) n.data = o;
    textOrig.delete(n);
    textMine.delete(n);
  }
}

function doAttr(el: Element, a: string) {
  const cur = el.getAttribute(a);
  if (cur == null) return;
  let orig = attrOrig.get(el), mine = attrMine.get(el);
  if (!orig) { orig = new Map(); attrOrig.set(el, orig); }
  if (!mine) { mine = new Map(); attrMine.set(el, mine); }
  if (lang === 'en') {
    if (mine.get(a) === cur) return;
    orig.set(a, cur);
    const tr = translate(cur);
    if (tr != null) { mine.set(a, tr); if (tr !== cur) el.setAttribute(a, tr); }
    else mine.delete(a);
  } else {
    const o = orig.get(a);
    if (o != null && mine.get(a) === cur) el.setAttribute(a, o);
    orig.delete(a);
    mine.delete(a);
  }
}

function walk(root: Node) {
  if (root.nodeType === 3) { if (!skipped(root.parentElement)) doText(root as Text); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1 && skipped(root as Element)) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeType === 1 && (SKIP.has((n as Element).tagName) || (n as Element).hasAttribute('data-no-i18n'))
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const visit = (n: Node) => {
    if (n.nodeType === 3) doText(n as Text);
    else for (const a of ATTRS) if ((n as Element).hasAttribute(a)) doAttr(n as Element, a);
  };
  if (root.nodeType === 1) visit(root);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) visit(n);
}

let titleOrig = '';
function doHead() {
  const t = document.title;
  if (lang === 'en') {
    if (t !== titleMine) { titleOrig = t; const tr = translate(t); titleMine = tr ?? t; if (tr) document.title = tr; }
  } else if (titleOrig && t === titleMine) { document.title = titleOrig; titleMine = ''; }
  const meta = document.querySelector('meta[name="description"]');
  if (meta) doAttrContent(meta);
}
let titleMine = '';
function doAttrContent(el: Element) {
  const cur = el.getAttribute('content') ?? '';
  const o = (el as any).__ptContent as string | undefined;
  if (lang === 'en') {
    if ((el as any).__enContent === cur) return;
    (el as any).__ptContent = cur;
    const tr = translate(cur);
    if (tr) { (el as any).__enContent = tr; el.setAttribute('content', tr); }
  } else if (o != null && (el as any).__enContent === cur) {
    el.setAttribute('content', o);
    (el as any).__enContent = undefined;
  }
}

function apply() {
  writing = true;
  const r = document.documentElement;
  r.dataset.lang = lang;
  r.lang = lang === 'en' ? 'en' : 'pt-BR';
  walk(document.body);
  doHead();
  syncButtons();
  writing = false;
  r.classList.add('i18n-ready');
}

function syncButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((b) => {
    b.setAttribute('aria-label', lang === 'en' ? 'mudar o idioma para português' : 'switch language to English');
    b.title = lang === 'en' ? 'Português' : 'English';
    b.querySelectorAll<HTMLElement>('[data-l]').forEach((s) => s.classList.toggle('is-on', s.dataset.l === lang));
  });
}

const obs = new MutationObserver((list) => {
  if (writing || lang === 'pt') return;
  writing = true;
  for (const m of list) {
    if (m.type === 'characterData') { const n = m.target as Text; if (!skipped(n.parentElement)) doText(n); }
    else if (m.type === 'attributes') { const el = m.target as Element; if (!skipped(el)) doAttr(el, m.attributeName!); }
    else m.addedNodes.forEach((n) => walk(n));
  }
  writing = false;
});

function setLang(next: Lang) {
  lang = next;
  try { localStorage.setItem(KEY, next); } catch {}
  apply();
}

function read(): Lang {
  try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'pt'; } catch { return 'pt'; }
}

lang = read();
apply();
obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
new MutationObserver(() => { if (lang === 'en' && !writing) doHead(); }).observe(document.head, { subtree: true, childList: true, characterData: true });

document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('[data-lang-toggle]');
  if (b) setLang(lang === 'en' ? 'pt' : 'en');
});
// o ClientRouter troca o <body> e os atributos do <html> a cada navegação
document.addEventListener('astro:after-swap', () => apply());
document.addEventListener('astro:page-load', () => apply());

/** pra texto gerado em JS que não passa pelo DOM (ex.: alert, clipboard) */
export const t = (s: string) => (lang === 'en' ? translate(s) ?? s : s);
