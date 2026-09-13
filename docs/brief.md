# Brief: Miguxa

> **Projeto conceitual / portfólio.** A loja é fictícia: nome, produtos, preços, políticas, recados e histórias foram criados para o conceito. Nada disso descreve um negócio real. O rodapé e o checkout deixam isso explícito para o visitante.

```yaml
projeto:
  tipo: e-commerce conceitual multi-página (home, loja, produto, provador, lookbook, sobre, contato, checkout)
  nome: Miguxa
  real_ou_conceito: conceito                      # [E] pedido do usuário: "loja de roupas fictícia"
negocio:
  o_que_faz: vende roupas e acessórios dos anos 2000, com peças originais garimpadas e releituras novas  # [H]
  posicionamento: moda nostálgica, divertida e acessível; excêntrica no visual, clara na compra        # [E]/[H]
  local: Brasil, loja online                      # [?]
  diferenciais:
    - mistura Y2K global (patricinha, pop star) com Brasil 2000 (axé, praia, fotolog, Galeria do Rock)  # [E]
    - provador "monte seu look" que vira carrinho  # [E] extra escolhido
objetivos:
  negocio: vender looks completos (ticket maior) e peças avulsas
  acao_principal: adicionar ao carrinho → finalizar compra
  acoes_secundarias: montar look no provador, explorar lookbook, cupom do MSN, newsletter
usuario:
  quem: millennials nostálgicos (25–38) que viveram Orkut/MSN e Gen Z fã de Y2K (16–25)   # [?]
  de_onde_chega: Instagram/TikTok com um look específico                                    # [H]
  o_que_sabe: gosta da estética; não sabe se a peça é original, se serve, se combina             # [H]
  o_que_quer: achar a peça do look e montar o conjunto sem errar                                # [H]
  hesitacoes: [tamanho/modelagem de cintura baixa, original vs. releitura, frete, troca, combinar peças]  # [H]
conteudo:
  disponivel: nenhum material de cliente (conceito)
  fonte_da_verdade: este brief + src/data/*
  pendente: nada bloqueia; ver docs/conteudo-pendente.md para virar loja real
marca:
  identidade_existente: não, criada do zero       # [E] "pode criar logo, tema, textos e linguagem"
  voz: pt-BR com gírias da internet 2000 (miguxês com moderação); informação de compra sempre clara  # [E]
visual:
  sensacao: [excêntrica, nostálgica, brilhante, divertida, "extra", confiável na hora de pagar]
  direcao_desejada: Y2K desktop (janelas XP, stickers, cromado, holográfico) + estrutura de loja da ref. 3  # [E]
  modulo_design_system: maximalism-dopamine (âncora, adaptado para claro/pastel) + vaporwave (apoio pontual)
  novidade: experimental
  referencias: [ref1 dollhouse desktop Y2K, ref2 moodboard colagem 2000s, ref3 RE:WEAR estrutura de loja]
  evitar: [logos de marcas reais (Von Dutch, Juicy, Hello Kitty etc.), neon escuro cyberpunk, glitch piscante]
acabamento: premium
assets:
  disponiveis: []
  busca_externa_permitida: true   # [E] "busque imagens royalty free"
  ia_generativa_permitida: false
tecnico:
  stack: Astro + TypeScript + Tailwind v4 + ilhas Preact + nanostores
  hospedagem: Vercel               # [E] inicialmente só local; depois o usuário pediu GitHub privado + Vercel
  repositorio: GitHub privado
  integracoes: [ViaCEP para autocompletar endereço no checkout]
  restricoes: [sem backend: pagamento, contato e newsletter são simulados e dizem isso]
requisitos:
  prioridade_mobile: alta
  acessibilidade: [teclado em todas as janelas, reduced motion, som nunca automático]
hipoteses:
  - público duplo millennial nostálgico + Gen Z Y2K
  - chegada por redes sociais com foco em look completo
  - dúvida principal é modelagem/tamanho e combinação de peças
```

## Decisões do usuário (2026-09-13)
- Linguagem: pt-BR com gírias da internet 2000
- Escopo: multi-página com loja funcional (filtros, carrinho, checkout)
- Extras: desktop Windows XP/MSN, provador "monte seu look", player de música + tela de loading
- Publicação: só local no build inicial; depois GitHub privado + Vercel
