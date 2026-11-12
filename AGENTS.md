# Miguxa (loja fictícia anos 2000)

Site criado com a skill **site-studio**. Antes de qualquer alteração, leia:
- `docs/brief.md`: contexto, público, decisões do usuário, hipóteses
- `docs/direcao.md`: conceito, DNA visual, assinaturas, mapa narrativo, revisão sênior
- `docs/conteudo-pendente.md`: o que faltaria para virar loja real
- `docs/assets.md`: origem e créditos das fotos

## Regras deste projeto
- **Projeto conceitual:** conteúdo fictício é permitido, mas o aviso "loja fictícia" deve continuar no rodapé, no checkout e no FAQ.
- Preserve o conceito "a loja é o PC da sua melhor amiga em 2003" e as 4 assinaturas (janela XP pastel, letreiro bolha, colagem de fotolog, moldura de sistema).
- Nada de logo de marca real nas fotos (Von Dutch, Juicy, Hello Kitty, Nike…).
- Tokens em `src/styles/global.css` (`@theme` + `:root`). Componentes de sistema: `.win`, `.bubble`, `.btn`, `.xbtn`, `.input`, `.chip`, `.badge`.
- Todo movimento respeita `prefers-reduced-motion` e o toggle `html[data-motion="off"]` do Painel de controle. Som só toca com clique.
- Verifique visualmente em 390 e 1440 antes de dar algo por concluído.

## Stack e comandos
- Astro 7 + TypeScript + Tailwind v4 + ilhas Preact + nanostores (`@nanostores/persistent` para carrinho, cupom e preferências)
- `ClientRouter` com `transition:persist` mantém barra de tarefas, carrinho, Winamp e MSN entre páginas
- Rodar: `npm run dev` · Build: `npm run build` · Tipos: `npx astro check`
- Publicação: repositório privado no GitHub + Vercel (pedido do usuário em 2026-09-13; antes era só local). Push em `main` publica.

## Onde fica o quê
- Catálogo: `src/data/products.ts` · Lookbook: `src/data/looks.ts` · Créditos: `src/data/credits.ts`
- Boneca e guarda-roupa do provador: `src/islands/doll.tsx` (cada peça aponta para um slug do catálogo)
- Músicas chiptune: `src/lib/chiptune.ts` · Ícones pixel e stickers SVG: `src/lib/art.ts`
- Comportamentos globais (janelas arrastáveis, letreiro, brilho no cursor): `src/scripts/desktop.ts`
- CSS: `global.css` (tokens e componentes) · `os.css` (barra de tarefas, carrinho, winamp, conexão, MSN) · `shop.css` (cards, catálogo, compra) · `pages.css` (provador, lookbook, linha do tempo, contato, checkout) · `islands.css`

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Full documentation: https://docs.astro.build

## Decisões registradas
- 2026-09-13: `scopedStyleStrategy: 'class'` para que classes passadas a componentes filhos (stickers, janelas) recebam o escopo do pai.
- 2026-11-11: botão PT/EN no cabeçalho. O site continua escrito em PT; em EN, `src/scripts/i18n.ts` troca textos e atributos no DOM usando `src/i18n/en.ts` (dicionário + padrões com regex). **Texto novo em PT precisa de entrada em `en.ts`**, senão aparece em português no modo EN. Preferência salva em `localStorage` (`miguxa:lang`).
- 2026-09-13: carrinho só renderiza depois de montar no navegador (evita divergência de hidratação com o localStorage).
