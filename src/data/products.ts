import type { ImageMetadata } from 'astro';

import babylook from '../assets/img/p-babylook-moranguinho.jpg';
import topLenco from '../assets/img/p-top-lenco-ipanema.jpg';
import regataOnda from '../assets/img/p-regata-onda-tropical.jpg';
import conjEspiral from '../assets/img/p-conjunto-espiral-rosa.jpg';
import conjPlush from '../assets/img/p-conjunto-plush-lilas.jpg';
import conjMoletom from '../assets/img/p-conjunto-moletom-chiclete.jpg';
import saintTropez from '../assets/img/p-calca-saint-tropez-destroyed.jpg';
import bocaSino from '../assets/img/p-calca-boca-de-sino.jpg';
import baggy from '../assets/img/p-calca-baggy-galeria.jpg';
import conjJeans from '../assets/img/p-conjunto-jeans-total.jpg';
import cardiga from '../assets/img/p-cardiga-cropped-informatica.jpg';
import pelucia from '../assets/img/p-casaco-pelucia-chiclete.jpg';
import baguete from '../assets/img/p-bolsa-baguete-coracao.jpg';
import transversal from '../assets/img/p-bolsa-transversal-faixa.jpg';
import oculosGatinho from '../assets/img/p-oculos-gatinho-menta.jpg';
import oculosCoracao from '../assets/img/p-oculos-coracao-paquera.jpg';
import oculosEspelhado from '../assets/img/p-oculos-espelhado-sunset.jpg';
import presilha from '../assets/img/p-presilha-borboleta-strass.jpg';
import pulseira from '../assets/img/p-pulseira-micanga-arco-iris.jpg';
import tamanco from '../assets/img/p-tamanco-plataforma-laje.jpg';
import sandalia from '../assets/img/p-sandalia-perola-debutante.jpg';
import bota from '../assets/img/p-bota-plataforma-choque.jpg';
import coturno from '../assets/img/p-coturno-fivelas-fotolog.jpg';
import xuxinha from '../assets/img/p-xuxinha-cetim-kit.jpg';
import bone from '../assets/img/p-bone-lan-house.jpg';
import tomara from '../assets/img/p-tomara-que-caia-balada.jpg';
import crocheVerao from '../assets/img/p-top-croche-verao.jpg';
import crocheLaranja from '../assets/img/p-top-croche-laranja.jpg';

export type CategoryId = 'tops' | 'conjuntos' | 'partes-de-baixo' | 'casacos' | 'bolsas' | 'acessorios' | 'calcados';
export type VibeId = 'patricinha' | 'axe-praia' | 'fotolog-emo' | 'skatista' | 'balada-pop';

export const categories: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'tops', label: 'blusinhas & tops', icon: 'shirt' },
  { id: 'conjuntos', label: 'conjuntinhos', icon: 'star' },
  { id: 'partes-de-baixo', label: 'calças & saias', icon: 'jeans' },
  { id: 'casacos', label: 'casaquinhos', icon: 'heart' },
  { id: 'bolsas', label: 'bolsas', icon: 'bag' },
  { id: 'acessorios', label: 'acessórios', icon: 'sparkle' },
  { id: 'calcados', label: 'calçados', icon: 'boot' },
];

export const vibes: { id: VibeId; label: string; tagline: string; color: string }[] = [
  { id: 'patricinha', label: 'patricinha', tagline: 'rosa, plush e óculos na cabeça', color: '#ff7ac6' },
  { id: 'axe-praia', label: 'axé & praia', tagline: 'abadá cortado, crochê e tamanco na areia', color: '#ffd15c' },
  { id: 'fotolog-emo', label: 'fotolog emo', tagline: 'franja, coturno e flog atualizado', color: '#7c5ce0' },
  { id: 'skatista', label: 'skatista', tagline: 'baggy, boné e rolê na Galeria', color: '#6fcf97' },
  { id: 'balada-pop', label: 'balada pop', tagline: 'tomara que caia, brilho e clipe no Disk', color: '#5eb2f5' },
];

export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  category: CategoryId;
  vibes: VibeId[];
  sizes: string[];
  color: string;
  kind: 'original' | 'releitura';
  stock: number;
  isNew?: boolean;
  img: ImageMetadata;
  imgPos?: string;
  alt: string;
  blurb: string;
  details: string[];
  pairs: string[];
};

const ROUPA = ['PP', 'P', 'M', 'G', 'GG'];
const JEANS = ['34', '36', '38', '40', '42', '44'];
const PES = ['34', '35', '36', '37', '38', '39'];
const UNICO = ['único'];

export const products: Product[] = [
  {
    slug: 'baby-look-moranguinho',
    name: 'Baby look Moranguinho',
    price: 69.9,
    category: 'tops', vibes: ['patricinha', 'balada-pop'], sizes: ROUPA, color: 'branca com manga rosa',
    kind: 'releitura', stock: 14, isNew: true,
    img: babylook, imgPos: '50% 35%',
    alt: 'Modelo de cabelo cacheado e óculos usando baby look branca com mangas raglan rosa e estampa fofa',
    blurb: 'A baby look que toda miguxa tinha na gaveta: justinha, curtinha e com manga raglan rosa. Combina com saint-tropez e com tudo o que brilha.',
    details: ['Malha de algodão com elastano', 'Modelagem justa e cropped (acima do umbigo)', 'Estampa em silk que não racha na lavagem'],
    pairs: ['calca-saint-tropez-destroyed', 'oculos-coracao-paquera', 'presilha-borboleta-strass'],
  },
  {
    slug: 'top-lenco-ipanema',
    name: 'Top lenço Ipanema',
    price: 79.9,
    category: 'tops', vibes: ['axe-praia'], sizes: ['P', 'M', 'G'], color: 'branco estampado',
    kind: 'releitura', stock: 9,
    img: topLenco, imgPos: '50% 30%',
    alt: 'Modelo de cabelo castanho usando top frente única feito de lenço estampado',
    blurb: 'O lenço virou top no verão de 2002 e nunca mais saiu da praia. Amarração frente única nas costas, ajusta em qualquer corpo.',
    details: ['Viscose leve com toque sedoso', 'Frente única com amarração no pescoço e nas costas', 'Estampa de bandana com barrado'],
    pairs: ['calca-boca-de-sino', 'tamanco-plataforma-laje', 'pulseira-micanga-arco-iris'],
  },
  {
    slug: 'regata-onda-tropical',
    name: 'Regata Onda Tropical',
    price: 59.9,
    category: 'tops', vibes: ['axe-praia', 'balada-pop'], sizes: ROUPA, color: 'listras vermelho, azul e creme',
    kind: 'releitura', stock: 18,
    img: regataOnda, imgPos: '50% 45%',
    alt: 'Modelo usando regata frente única de tricô com listras onduladas vermelhas, azuis e creme',
    blurb: 'Tricô de listras em zigue-zague, o tipo de peça que aparecia em todo clipe de verão. Vai do luau à matinê.',
    details: ['Tricô de viscose com elastano', 'Frente única com alça fina', 'Comprimento cropped'],
    pairs: ['calca-baggy-galeria', 'oculos-gatinho-menta', 'xuxinha-cetim-kit'],
  },
  {
    slug: 'conjunto-espiral-rosa',
    name: 'Conjunto Espiral Rosa',
    price: 229.9, compareAt: 259.9,
    category: 'conjuntos', vibes: ['patricinha', 'balada-pop'], sizes: ROUPA, color: 'rosa, vermelho e branco',
    kind: 'releitura', stock: 6, isNew: true,
    img: conjEspiral, imgPos: '50% 30%',
    alt: 'Modelo loira de óculos rosa usando conjunto de top frente única e calça pantalona com estampa psicodélica em espiral rosa',
    blurb: 'Top frente única + pantalona de cintura baixa na estampa mais "chamei atenção no shopping" da loja. Dá pra usar separado também.',
    details: ['Crepe com elastano, não amassa', 'Top com amarração no pescoço', 'Calça de cintura baixa e boca larga', 'Vendido como conjunto'],
    pairs: ['oculos-espelhado-sunset', 'sandalia-perola-debutante', 'bolsa-baguete-coracao'],
  },
  {
    slug: 'conjunto-plush-lilas',
    name: 'Conjunto de plush Lilás',
    price: 259.9,
    category: 'conjuntos', vibes: ['patricinha'], sizes: ROUPA, color: 'lilás',
    kind: 'releitura', stock: 11,
    img: conjPlush, imgPos: '50% 40%',
    alt: 'Modelo usando conjunto esportivo lilás de jaqueta com zíper e calça, sentada em um parapeito',
    blurb: 'O conjunto de plush que fez a patricinha ir de pijama chique ao aeroporto. Jaqueta com zíper e calça com cós de elástico.',
    details: ['Plush de poliéster macio', 'Jaqueta com zíper e bolsos', 'Calça com cós de elástico e cordão'],
    pairs: ['oculos-gatinho-menta', 'bone-lan-house', 'bolsa-transversal-faixa'],
  },
  {
    slug: 'conjunto-moletom-chiclete',
    name: 'Conjunto moletom Chiclete',
    price: 199.9,
    category: 'conjuntos', vibes: ['patricinha', 'skatista'], sizes: ROUPA, color: 'rosa chiclete',
    kind: 'releitura', stock: 20,
    img: conjMoletom, imgPos: '50% 30%',
    alt: 'Modelo loira usando moletom com capuz e calça de moletom rosa-claro sobre fundo branco',
    blurb: 'Moletom oversized com capuz e calça jogger no rosa mais chiclete possível. Uniforme oficial de maratona de Sessão da Tarde.',
    details: ['Moletom flanelado 70% algodão', 'Blusão oversized com capuz', 'Calça com barra de ribana'],
    pairs: ['bone-lan-house', 'xuxinha-cetim-kit', 'oculos-coracao-paquera'],
  },
  {
    slug: 'calca-saint-tropez-destroyed',
    name: 'Calça saint-tropez Destroyed',
    price: 149.9,
    category: 'partes-de-baixo', vibes: ['balada-pop', 'patricinha'], sizes: ['38'], color: 'jeans claro',
    kind: 'original', stock: 1,
    img: saintTropez, imgPos: '50% 50%',
    alt: 'Modelo agachada usando calça jeans clara de cintura baixa e boca larga com rasgos nos joelhos e top rosa',
    blurb: 'Original de época, garimpada e lavada: cintura baixíssima, boca de sino e rasgos no joelho. Peça única, tamanho 38.',
    details: ['Jeans 100% algodão, peça de brechó higienizada', 'Cintura baixa (gancho curto)', 'Rasgos originais estabilizados por dentro', 'Só 1 peça'],
    pairs: ['baby-look-moranguinho', 'tamanco-plataforma-laje', 'presilha-borboleta-strass'],
  },
  {
    slug: 'calca-boca-de-sino',
    name: 'Calça boca de sino Fenda',
    price: 179.9,
    category: 'partes-de-baixo', vibes: ['balada-pop', 'fotolog-emo'], sizes: JEANS, color: 'jeans escuro',
    kind: 'releitura', stock: 12, isNew: true,
    img: bocaSino, imgPos: '50% 40%',
    alt: 'Calça jeans escura de cintura baixa com boca de sino e fenda na barra vestida por modelo sobre fundo branco',
    blurb: 'Jeans escuro de cintura baixa com fenda na barra: alonga a perna e deixa o tamanco aparecer. A saint-tropez que você usa até hoje.',
    details: ['Denim com 2% de elastano', 'Cintura baixa com cós de 3 cm', 'Fenda lateral na barra'],
    pairs: ['tomara-que-caia-balada', 'coturno-fivelas-fotolog', 'bolsa-baguete-coracao'],
  },
  {
    slug: 'calca-baggy-galeria',
    name: 'Calça baggy Galeria',
    price: 169.9,
    category: 'partes-de-baixo', vibes: ['skatista'], sizes: JEANS, color: 'jeans médio',
    kind: 'releitura', stock: 15,
    img: baggy, imgPos: '50% 55%',
    alt: 'Modelo de camiseta branca usando calça jeans baggy azul-clara com leve puído no joelho',
    blurb: 'Larguinha do quadril à barra, com puído leve no joelho. Feita pra rolê de skate, pista de dança e fila do show.',
    details: ['Denim 100% algodão amaciado', 'Modelagem baggy de cintura média', 'Barra que pode dobrar'],
    pairs: ['regata-onda-tropical', 'bone-lan-house', 'bolsa-transversal-faixa'],
  },
  {
    slug: 'conjunto-jeans-total',
    name: 'Conjunto jeans total',
    price: 239.9,
    category: 'conjuntos', vibes: ['balada-pop', 'patricinha'], sizes: ['P', 'M'], color: 'jeans médio',
    kind: 'original', stock: 2,
    img: conjJeans, imgPos: '50% 35%',
    alt: 'Modelo usando corselet jeans com amarração e minissaia jeans combinando, com chinelo',
    blurb: 'Corselet com amarração + minissaia, tudo jeans, do jeitinho que o tapete vermelho de 2001 pediu. Duas peças garimpadas.',
    details: ['Jeans de época, higienizado', 'Corselet com ilhoses e cordão', 'Minissaia de cintura baixa', 'Só 2 conjuntos (P e M)'],
    pairs: ['bota-plataforma-choque', 'oculos-espelhado-sunset', 'presilha-borboleta-strass'],
  },
  {
    slug: 'cardiga-cropped-informatica',
    name: 'Cardigã cropped Aula de Informática',
    price: 119.9,
    category: 'casacos', vibes: ['fotolog-emo', 'balada-pop'], sizes: ROUPA, color: 'azul-bebê',
    kind: 'releitura', stock: 10, isNew: true,
    img: cardiga, imgPos: '50% 25%',
    alt: 'Modelo morena usando cardigã cropped azul-bebê, minissaia xadrez e botas pretas sobre fundo branco',
    blurb: 'Cropped de manga comprida no azul do papel de parede do XP. Com saia xadrez e bota é look de quem pegava o computador da escola pra ver fotolog.',
    details: ['Tricô canelado de acrílico macio', 'Botões de pérola', 'Comprimento na cintura'],
    pairs: ['coturno-fivelas-fotolog', 'presilha-borboleta-strass', 'bolsa-baguete-coracao'],
  },
  {
    slug: 'casaco-pelucia-chiclete',
    name: 'Casaco de pelúcia Chiclete',
    price: 289.9,
    category: 'casacos', vibes: ['patricinha', 'balada-pop'], sizes: ['P', 'M', 'G'], color: 'rosa',
    kind: 'releitura', stock: 5,
    img: pelucia, imgPos: '50% 40%',
    alt: 'Modelo de óculos usando casaco de pelúcia rosa felpudo sobre fundo roxo',
    blurb: 'Pelo sintético bem felpudo, rosa algodão-doce, pra chegar na balada parecendo capa de revista teen. 100% livre de pele animal.',
    details: ['Pelo sintético (não é pele animal)', 'Forro de cetim', 'Fecho de colchete escondido'],
    pairs: ['conjunto-espiral-rosa', 'oculos-coracao-paquera', 'bota-plataforma-choque'],
  },
  {
    slug: 'bolsa-baguete-coracao',
    name: 'Bolsa baguete Coração',
    price: 139.9,
    category: 'bolsas', vibes: ['patricinha', 'fotolog-emo'], sizes: UNICO, color: 'branca com prata',
    kind: 'original', stock: 1,
    img: baguete, imgPos: '40% 50%',
    alt: 'Bolsa baguete branca de couro sintético com fivelas, corrente prateada e pingente de coração segurada perto do rosto',
    blurb: 'Baguete branquinha de fivela com corrente e pingente de coração. Garimpada numa feira de antiguidades, cabe o celular flip e o gloss.',
    details: ['Couro sintético de época', 'Alça curta de ombro + corrente decorativa', 'Só 1 peça'],
    pairs: ['conjunto-espiral-rosa', 'cardiga-cropped-informatica', 'oculos-coracao-paquera'],
  },
  {
    slug: 'bolsa-transversal-faixa',
    name: 'Bolsa transversal Faixa',
    price: 109.9,
    category: 'bolsas', vibes: ['patricinha', 'skatista'], sizes: UNICO, color: 'rosa com faixa amarela',
    kind: 'releitura', stock: 13,
    img: transversal, imgPos: '50% 50%',
    alt: 'Bolsa transversal rosa-claro com faixa diagonal amarela e alça de corrente, sobre superfície branca',
    blurb: 'Rosinha com faixa amarela e alça de corrente: cabe carteira, MP3 e o bilhete da amiga. Leva no ombro ou cruzada.',
    details: ['Couro sintético', 'Alça de corrente removível', 'Fecho magnético'],
    pairs: ['conjunto-plush-lilas', 'calca-baggy-galeria', 'oculos-gatinho-menta'],
  },
  {
    slug: 'oculos-gatinho-menta',
    name: 'Óculos gatinho Menta',
    price: 49.9,
    category: 'acessorios', vibes: ['patricinha', 'axe-praia'], sizes: UNICO, color: 'verde-menta',
    kind: 'releitura', stock: 30,
    img: oculosGatinho, imgPos: '50% 60%',
    alt: 'Óculos de sol gatinho com armação verde-menta sobre fundo rosa e azul',
    blurb: 'Armação gatinho verde-menta que salva qualquer foto de câmera digital. Lente com proteção UV400.',
    details: ['Armação de acetato', 'Lente com proteção UV400', 'Acompanha saquinho de cetim'],
    pairs: ['regata-onda-tropical', 'conjunto-plush-lilas', 'top-croche-verao'],
  },
  {
    slug: 'oculos-coracao-paquera',
    name: 'Óculos coração Paquera',
    price: 39.9,
    category: 'acessorios', vibes: ['patricinha', 'balada-pop'], sizes: UNICO, color: 'branco',
    kind: 'releitura', stock: 25,
    img: oculosCoracao, imgPos: '50% 55%',
    alt: 'Óculos de sol em formato de coração com armação branca sobre superfície marrom',
    blurb: 'Coraçãozinho branco pra olhar o crush por cima da lente. Leve, divertido e com UV400 de verdade.',
    details: ['Armação de policarbonato', 'Lente com proteção UV400'],
    pairs: ['baby-look-moranguinho', 'conjunto-moletom-chiclete', 'casaco-pelucia-chiclete'],
  },
  {
    slug: 'oculos-espelhado-sunset',
    name: 'Óculos espelhado Sunset',
    price: 54.9,
    category: 'acessorios', vibes: ['axe-praia', 'balada-pop'], sizes: UNICO, color: 'lente rosa espelhada',
    kind: 'releitura', stock: 17,
    img: oculosEspelhado, imgPos: '50% 50%',
    alt: 'Óculos de sol redondo de metal preto com lentes espelhadas rosa e laranja',
    blurb: 'Lente espelhada rosa-pôr-do-sol com ponte dupla. Para trio elétrico, show de verão e foto no espelho do elevador.',
    details: ['Armação de metal', 'Lente espelhada com UV400'],
    pairs: ['conjunto-espiral-rosa', 'top-croche-laranja', 'conjunto-jeans-total'],
  },
  {
    slug: 'presilha-borboleta-strass',
    name: 'Presilha borboleta de strass',
    price: 29.9,
    category: 'acessorios', vibes: ['patricinha', 'balada-pop', 'fotolog-emo'], sizes: UNICO, color: 'prata',
    kind: 'releitura', stock: 40,
    img: presilha, imgPos: '50% 50%',
    alt: 'Presilha de cabelo prateada em formato de borboleta cravejada de strass sobre fundo preto',
    blurb: 'Borboleta de strass pra prender a franja de lado. Use uma só se for tímida, ou seis se for miguxa.',
    details: ['Metal banhado com strass', 'Presilha de pressão'],
    pairs: ['baby-look-moranguinho', 'cardiga-cropped-informatica', 'calca-saint-tropez-destroyed'],
  },
  {
    slug: 'pulseira-micanga-arco-iris',
    name: 'Pulseira de miçanga Arco-íris',
    price: 24.9,
    category: 'acessorios', vibes: ['axe-praia', 'skatista'], sizes: UNICO, color: 'colorida',
    kind: 'releitura', stock: 50,
    img: pulseira, imgPos: '50% 50%',
    alt: 'Pulseira elástica de miçangas coloridas com pingente prateado de pompom',
    blurb: 'Miçanga colorida com pingente, igual às que a gente trocava no recreio. Elástico que não arrebenta no primeiro axé.',
    details: ['Miçangas de vidro', 'Fio elástico reforçado', 'Pingente de metal'],
    pairs: ['top-lenco-ipanema', 'top-croche-verao', 'tamanco-plataforma-laje'],
  },
  {
    slug: 'tamanco-plataforma-laje',
    name: 'Tamanco plataforma Laje',
    price: 159.9,
    category: 'calcados', vibes: ['axe-praia', 'balada-pop'], sizes: PES, color: 'vinho com sola bege',
    kind: 'releitura', stock: 8,
    img: tamanco, imgPos: '50% 60%',
    alt: 'Par de sandálias plataforma com tiras cruzadas vinho e solado alto bege sobre fundo rosa-claro',
    blurb: 'Plataforma de 6 cm com tiras cruzadas: ganha altura sem perder o equilíbrio na laje. Solado leve de EVA.',
    details: ['Tiras de couro sintético', 'Plataforma de EVA com 6 cm', 'Fivela ajustável no tornozelo'],
    pairs: ['top-lenco-ipanema', 'calca-saint-tropez-destroyed', 'pulseira-micanga-arco-iris'],
  },
  {
    slug: 'sandalia-perola-debutante',
    name: 'Sandália pérola Debutante',
    price: 189.9,
    category: 'calcados', vibes: ['patricinha', 'balada-pop'], sizes: PES, color: 'branca com pérolas',
    kind: 'releitura', stock: 7,
    img: sandalia, imgPos: '50% 55%',
    alt: 'Sandália de salto e meia-pata coberta de pérolas com laço de strass apoiada na grama',
    blurb: 'Meia-pata toda de pérola com laço de strass. É a sandália da festa de 15 anos que você queria ter ido.',
    details: ['Pérolas sintéticas aplicadas à mão', 'Salto de 11 cm com meia-pata de 3 cm', 'Tira no tornozelo'],
    pairs: ['conjunto-espiral-rosa', 'tomara-que-caia-balada', 'bolsa-baguete-coracao'],
  },
  {
    slug: 'bota-plataforma-choque',
    name: 'Bota plataforma Choque',
    price: 299.9,
    category: 'calcados', vibes: ['balada-pop', 'patricinha'], sizes: PES, color: 'rosa-choque verniz',
    kind: 'releitura', stock: 4,
    img: bota, imgPos: '50% 50%',
    alt: 'Botas cano curto de verniz rosa-choque com plataforma alta sobre tapete felpudo rosa com globo espelhado',
    blurb: 'Verniz rosa-choque com plataforma tratorada: bota de pop star de clipe. Chega antes de você na pista.',
    details: ['Verniz sintético', 'Plataforma de 8 cm', 'Zíper lateral'],
    pairs: ['conjunto-jeans-total', 'casaco-pelucia-chiclete', 'oculos-espelhado-sunset'],
  },
  {
    slug: 'coturno-fivelas-fotolog',
    name: 'Coturno de fivelas Fotolog',
    price: 279.9,
    category: 'calcados', vibes: ['fotolog-emo'], sizes: PES, color: 'preto',
    kind: 'releitura', stock: 9,
    img: coturno, imgPos: '50% 70%',
    alt: 'Pernas com meias pretas até a coxa calçando coturnos pretos de plataforma com várias fivelas prateadas, ao lado de um gato',
    blurb: 'Plataforma preta com cinco fivelas prateadas. A trilha sonora é emo e o flog tem 3 atualizações por dia.',
    details: ['Couro sintético fosco', 'Plataforma de 7 cm', 'Fivelas funcionais + zíper interno'],
    pairs: ['cardiga-cropped-informatica', 'calca-boca-de-sino', 'presilha-borboleta-strass'],
  },
  {
    slug: 'xuxinha-cetim-kit',
    name: 'Kit xuxinha de cetim (4)',
    price: 34.9,
    category: 'acessorios', vibes: ['patricinha', 'skatista'], sizes: UNICO, color: 'rosa, creme, branco e azul',
    kind: 'releitura', stock: 60,
    img: xuxinha, imgPos: '50% 50%',
    alt: 'Quatro xuxinhas de cetim nas cores rosa, creme, branco e azul sobre fundo claro',
    blurb: 'Quatro xuxinhas de cetim que não marcam o cabelo. Uma pro pulso, uma pro coque e duas pra emprestar.',
    details: ['Cetim de poliéster', 'Elástico que não marca'],
    pairs: ['conjunto-moletom-chiclete', 'regata-onda-tropical', 'bone-lan-house'],
  },
  {
    slug: 'bone-lan-house',
    name: 'Boné Lan House',
    price: 59.9,
    category: 'acessorios', vibes: ['skatista', 'patricinha'], sizes: UNICO, color: 'rosa-claro',
    kind: 'releitura', stock: 22,
    img: bone, imgPos: '50% 30%',
    alt: 'Modelo de cabelo longo usando boné rosa-claro com a aba abaixada, na cidade',
    blurb: 'Boné de aba curva rosa-claro, pra esconder a franja ruim e ir direto pra lan house. Regulagem atrás.',
    details: ['Sarja de algodão', 'Regulagem de fivela', 'Aba pré-curvada'],
    pairs: ['conjunto-moletom-chiclete', 'calca-baggy-galeria', 'conjunto-plush-lilas'],
  },
  {
    slug: 'tomara-que-caia-balada',
    name: 'Tomara que caia Balada',
    price: 64.9,
    category: 'tops', vibes: ['balada-pop'], sizes: ROUPA, color: 'branco',
    kind: 'releitura', stock: 16,
    img: tomara, imgPos: '50% 30%',
    alt: 'Modelo usando top tomara que caia branco e calça jeans rasgada em frente a um mural colorido',
    blurb: 'O top branco que não cai nem na coreografia inteira. Silicone por dentro e malha canelada que abraça.',
    details: ['Malha canelada com elastano', 'Faixa de silicone antideslizante', 'Comprimento cropped'],
    pairs: ['calca-boca-de-sino', 'sandalia-perola-debutante', 'oculos-espelhado-sunset'],
  },
  {
    slug: 'top-croche-verao',
    name: 'Top de crochê Verão 2002',
    price: 89.9,
    category: 'tops', vibes: ['axe-praia'], sizes: ['P', 'M', 'G'], color: 'azul em degradê',
    kind: 'releitura', stock: 8,
    img: crocheVerao, imgPos: '50% 30%',
    alt: 'Modelo de cabelo cacheado usando top de crochê frente única azul em degradê numa área verde',
    blurb: 'Crochê feito à mão em degradê azul, frente única. Vai do biquíni ao luau sem trocar de roupa.',
    details: ['Linha de algodão, crochê artesanal', 'Amarração no pescoço e nas costas', 'Cada peça tem pequenas variações'],
    pairs: ['pulseira-micanga-arco-iris', 'oculos-gatinho-menta', 'tamanco-plataforma-laje'],
  },
  {
    slug: 'top-croche-laranja',
    name: 'Top de crochê Trio Elétrico',
    price: 89.9,
    category: 'tops', vibes: ['axe-praia'], sizes: ['P', 'M', 'G'], color: 'laranja',
    kind: 'releitura', stock: 3, isNew: true,
    img: crocheLaranja, imgPos: '50% 35%',
    alt: 'Modelo sorrindo com faixa colorida na cabeça e top de crochê laranja frente única, com céu azul ao fundo',
    blurb: 'Laranja-abadá, crochê feito à mão e frente única. Pra atrás do trio, na areia ou no churrasco da tia.',
    details: ['Linha de algodão, crochê artesanal', 'Amarração frente única', 'Últimas unidades'],
    pairs: ['oculos-espelhado-sunset', 'pulseira-micanga-arco-iris', 'calca-saint-tropez-destroyed'],
  },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
export const vibeLabel = (id: VibeId) => vibes.find((v) => v.id === id)?.label ?? id;

/** versão leve e serializável, para as ilhas Preact */
export type LiteProduct = Omit<Product, 'img' | 'details' | 'pairs' | 'blurb'> & {
  thumb: string;
  thumb2x: string;
  blurb: string;
};
