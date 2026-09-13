# Direção criativa: Miguxa

## Conceito
**Tese:** *A loja é o PC da sua melhor amiga em 2003.* Cada parte do site é uma janela desse desktop: o MSN dá o cupom, o Winamp toca, o fotolog vira lookbook e o jogo de vestir vira provador.

**Tensão que resolve:** excesso nostálgico × clareza para comprar. O caos mora na moldura (janelas, stickers, brilho, letreiros); dentro das janelas, produto, preço, tamanho e frete são sempre legíveis e previsíveis.

**Verdades que sustentam o conceito:**
1. Quem ama Y2K reconhece o desktop XP, o MSN e o fotolog antes de ler qualquer texto.
2. Moda anos 2000 é vendida por *look inteiro* (baby look + saint-tropez + tamanco), não por peça solta.
3. A dúvida de compra é modelagem (cintura baixa, boca de sino) e "combina com o quê?".
4. No Brasil, os 2000 foram axé, praia, Orkut e Galeria do Rock, além do Y2K global de patricinha e pop star.
5. Peça original da época é única; releitura tem grade. Isso muda urgência e expectativa.

## Síntese de estilo
- **Âncora:** `maximalism-dopamine` · **Apoio:** `vaporwave` (só a ideia de "UI de sistema antigo")
- **Manter:** abundância, sobreposição intencional, sombras duras empilhadas, títulos com camadas.
- **Adaptar:** fundo escuro → papel lilás claro (as referências são claras e pastel); 5 acentos neon → pastéis de chiclete + um verde XP para o botão iniciar; tipografia caixa-alta → minúsculas de internet.
- **Rejeitar:** glow neon, glitch, grid perspectiva outrun, texto de acento em corpo de texto.
- **Inventar:** janela XP pastel como componente universal; título "bolha cromada"; Explorer do Windows como catálogo; assistente de instalação como checkout; fotolog com hotspots como lookbook.
- **Tese de estilo:** "Esta interface parece o desktop decorado de uma adolescente em 2003 porque combina a abundância dopaminérgica do maximalismo com a disciplina de sistema operacional (janelas, barras, diálogos), expressa por janelas pastel, letreiro bolha cromado, colagem de fotolog e moldura de sistema (ticker, xadrez e barra de tarefas)."
- **Novidade:** experimental · **Acabamento:** premium

## DNA visual
| Dimensão | Decisão | Ligação com o conceito |
|---|---|---|
| Composição | Desktop: janelas sobrepostas em grid assimétrico com stickers vazando das bordas; seções de loja em grids limpos dentro de janelas | o caos é o desktop, a ordem é o conteúdo da janela |
| Tipografia | **Bagel Fat One** (letreiro bolha, só títulos) + **Space Mono** (texto e UI) + Tahoma do sistema nas barras de título | letreiro de fotolog + "máquina de escrever digital" + XP de verdade, sem custo de fonte |
| Cor | Papel `#FBF6FF`; tinta ameixa `#2B1638`; chiclete `#FF7AC6` (ação), lilás `#C7B3FF`, azul-bebê `#A8DAFF`, menta, manteiga; verde XP só no "iniciar"; 70 papel / 20 pastéis / 10 ameixa | cores de gloss, gel de cabelo e papel de carta; ameixa garante contraste AA em tudo |
| Forma | Janelas com raio 8px no topo, bordas 1.5–2px ameixa, sombra dura deslocada; botões pílula com borda e sombra | chrome do Windows + adesivo recortado |
| Componentes | Janela, botão "plástico" (gloss + sombra dura), inputs afundados estilo XP, abas de "propriedades", barras de progresso em blocos | vocabulário de sistema que todo mundo conhece |
| Imagem | Fotos com luz de flash e cor saturada, sempre dentro de moldura (janela, polaroid, capa de CD) | nada de foto solta: tudo é arquivo aberto no PC |
| Textura | Papel com grade pontilhada, brilhos ✦, holográfico nas faixas, xadrez preto e branco nas bordas | papel de carta + fita holográfica + faixa de Vans |
| Motion | Elástico e curto: janelas "abrem" com escala e leve overshoot, MSN "chama atenção" tremendo, cópia de arquivo ao adicionar ao carrinho | o comportamento do XP, mais divertido |

## Assinaturas visuais
1. **Janela XP pastel** (`Window.astro`, `.win`): em todos os módulos (produtos, filtros, carrinho, formulários). Arrastável no desktop, "enrola" ao minimizar.
2. **Letreiro bolha cromada** (`.bubble` com `data-text`): H1 e H2 com gradiente chiclete→branco, contorno ameixa e extrusão lilás.
3. **Colagem de fotolog** (`Sticker.astro`, `.polaroid`, `.tape`): borboletas, estrelas cromadas, CD, celular flip, beijo de batom, polaroids com fita.
4. **Moldura de sistema**: ticker com xadrez no topo, barra de tarefas com iniciar e relógio embaixo, caminho `C:\Minhas Compras\…` como breadcrumb.

## Mapa narrativo (home)
| # | Seção | Estágio | Pergunta | Composição | Assinatura/motion | Conteúdo-chave |
|---|---|---|---|---|---|---|
| 0 | Ticker + header | Chegada | onde estou? | faixa xadrez + nav com ícones pixel | letreiro rolando (pausável) | frete, drop de sexta, cupom |
| 1 | Desktop hero | Chegada | é loja de quê? | desktop assimétrico: título + janela de foto + MSN/Winamp/post-it | janelas abrem em cascata | "feita pra bombar no fotolog", CTA loja + provador |
| 2 | Faixa holográfica | Confiança | e o frete/troca? | faixa larga, 3 itens | brilho holográfico | frete grátis > R$199, troca 30 dias, Pix/3x |
| 3 | Chegou agora | Orientação | tem o quê de novo? | janela com 4 produtos | cópia de arquivo no add | 4 novidades + ver tudo |
| 4 | Escolha sua tribo | Orientação | é meu estilo? | capas de CD em leque | CD sai da caixinha no hover/foco | 5 tribos → loja filtrada |
| 5 | Provador (teaser) | Entendimento | combina junto? | split: boneca + passos | boneca troca de roupa sozinha (loop curto, pausa com reduced motion) | CTA abrir provador |
| 6 | Toda peça tem um scrap | Interesse | original ou cópia? | editorial: foto grande + polaroid + texto | fita adesiva, carimbo | original 200X × releitura |
| 7 | Coleção Verão na Laje | Desejo | como fica no corpo? | faixa horizontal com rolagem | fotos em filme de câmera | 4 looks → lookbook |
| 8 | Mural + playlist + clube | Prova/Ação | alguém usa? | 3 janelas lado a lado | scraps entrando | recados fictícios, newsletter com estados |
| 9 | Rodapé "tela de descanso" | Ação | e agora? | ameixa escuro com estrelas | estrelas cintilam | links, aviso de loja fictícia, créditos |

Outras páginas: **Loja** (Explorer com ícones grandes/detalhes, filtros, busca, ordenação, vazio), **Produto** (visualizador de imagens + propriedades em abas + "combina com"), **Provador** (jogo de vestir SVG → carrinho), **Lookbook** (fotolog com hotspots comprável), **Sobre** (história, linha do tempo 2000–2009, FAQ), **Contato** (janela do MSN), **Checkout** (assistente de instalação em 3 passos), **404** (erro do Internet Explorer).

## Demonstrações de interface
- **Provador "monte seu look":** incerteza "combina e quanto fica?" · escolhe blusa/parte de baixo/calçado/acessório/cabeça + tom de pele e cabelo + cenário · total atualizado · "levar o look todo" adiciona tudo · "sortear" e "salvar no fotolog" (localStorage).
- **Catálogo Explorer:** filtros por categoria, tribo, tamanho, preço e "só originais"; busca; ordenar; vista ícones/detalhes; URL sincronizada; estado vazio.
- **Checkout assistente:** dados → entrega (ViaCEP + frete) → pagamento (Pix/boleto/cartão de teste) → "instalando pedido" → sucesso. Validação inline, cupom, erro de CEP.

## Conversão
- **Ação principal:** adicionar ao carrinho → finalizar. **Secundárias:** provador, cupom, newsletter.
- **Objeções:** tamanho (tabela em cada produto + guia no sobre), original × releitura (selo + texto), frete (barra de progresso no carrinho), troca (faixa holográfica + FAQ).
- **Preço:** sempre visível, com Pix −5% e 3x sem juros.

## Motion
- **Assinaturas:** (1) tela de conexão discada na 1ª visita da sessão; (2) "copiando para o carrinho…" com folhinha voando; (3) MSN chamando atenção.
- **Tokens:** `--dur-fast 120ms`, `--dur-base 240ms`, `--dur-slow 520ms`, `--ease-pop cubic-bezier(.34,1.56,.64,1)`, `--ease-out cubic-bezier(.22,1,.36,1)`.
- Rastro de brilho no cursor (desktop, desligável no Painel de controle). Tudo desliga com reduced motion.

## Revisão sênior (2026-09-13)
| # | Área | Decisão fraca | Por que enfraquecia | Correção aplicada |
|---|---|---|---|---|
| 1 | Visual | Título do hero numa linha gigante espremia a janela da foto e o letreiro perdia o gradiente | a foto (o produto) virava detalhe e o título parecia um borrão escuro | título em 3 linhas com recuo em escada, grid com `minmax(0, …)`, letreiro refeito (contorno em `paint-order` + preenchimento por linha no `::after`) |
| 2 | UX | Pontos do lookbook em cima do rosto das modelos; perfil do flog empurrava o feed no mobile | escondia a expressão da foto e atrasava o conteúdo em 1 tela inteira | pontos reposicionados para as peças; no mobile o perfil vira um cartão compacto |
| 3 | Mobile | Boneca do provador cortada no quadril e total do look 3 telas abaixo | a demonstração principal perdia sentido no celular | boneca posicionada por altura absoluta e barra fixa "N peças · total · levar o look" |
| 4 | Técnica | Carrinho renderizado no servidor vazio e no navegador cheio; página de produto vazando 72px na horizontal | aviso de hidratação e layout distorcido na 1ª abertura; rolagem lateral no celular | carrinho monta só no cliente; colunas do produto com `minmax(0, 1fr)` |
| 5 | Conversão | "Combina com" deixava um buraco com 3 peças; aviso de cartão quebrado em colunas no checkout | o fim da página de produto parecia inacabado e o momento do pagamento parecia bugado | card de atalho para o provador completando a linha; aviso de pagamento reescrito como bloco único |

## Stack
Astro 7 + TypeScript + Tailwind v4, ilhas Preact com nanostores (carrinho persistente), `ClientRouter` com `transition:persist` para a música e a barra de tarefas continuarem entre páginas. Chiptune original sintetizado com Web Audio (sem arquivos de áudio nem direitos autorais).
