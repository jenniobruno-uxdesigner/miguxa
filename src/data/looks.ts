import type { ImageMetadata } from 'astro';
import type { VibeId } from './products';
import danca from '../assets/img/l-cintura-baixa-danca.jpg';
import oncinha from '../assets/img/l-oncinha-rosa.jpg';
import moletom from '../assets/img/l-moletom-rosa.jpg';
import estrelas from '../assets/img/l-estrelas-calca.jpg';
import van from '../assets/img/l-van-laranja.jpg';
import loira from '../assets/img/l-loira-praia.jpg';
import maquina from '../assets/img/l-maquina-pelucia.jpg';
import bandeira from '../assets/img/l-bandeira.jpg';

export type Look = {
  id: string;
  title: string;
  date: string;
  vibe: VibeId;
  img: ImageMetadata;
  alt: string;
  caption: string;
  spots: { x: number; y: number; slug: string }[];
  comments: { who: string; text: string }[];
};

/** Hotspots em % sobre a foto recortada em 4:5 (centralizada).
    As fotos são de banco: os pontos indicam peças da loja para montar um look parecido. */
export const looks: Look[] = [
  {
    id: 'coreografia', title: 'ensaio da coreografia', date: 'sex, 09/01/2026 · 23:47', vibe: 'balada-pop', img: danca,
    alt: 'Modelo dançando com o cabelo ao vento, de top preto e calça jeans clara de cintura baixa',
    caption: 'ensaiando a coreografia pro niver da Ju. cintura baixa + top justinho = não tem como dar errado <3',
    spots: [{ x: 52, y: 37, slug: 'tomara-que-caia-balada' }, { x: 58, y: 72, slug: 'calca-boca-de-sino' }, { x: 40, y: 22, slug: 'presilha-borboleta-strass' }],
    comments: [{ who: 'dani_starz', text: 'flog lindo!! passa no meu? xD' }, { who: 'thaizinha', text: 'q calça é essa amiga. PRECISO' }],
  },
  {
    id: 'gatinha', title: 'gatinha de sábado', date: 'sáb, 10/01/2026 · 16:20', vibe: 'fotolog-emo', img: oncinha,
    alt: 'Modelo de cabelo rosa e azul com tiara de orelhinha, vestido rosa estampado, meias 7/8 pretas e coturno',
    caption: 'vestido rosa de bichinho + meia 7/8 + coturno. minha mãe disse q parece fantasia, eu disse q é moda ¬¬',
    spots: [{ x: 48, y: 58, slug: 'conjunto-espiral-rosa' }, { x: 44, y: 84, slug: 'coturno-fivelas-fotolog' }, { x: 47, y: 25, slug: 'presilha-borboleta-strass' }],
    comments: [{ who: 'emo_do_bairro', text: 'a meia 7/8 com coturno é tudo' }, { who: 'lari.flog', text: 'add nos favoritos ✓' }],
  },
  {
    id: 'rosa', title: 'rosa até o cadarço', date: 'dom, 11/01/2026 · 11:05', vibe: 'patricinha', img: moletom,
    alt: 'Modelo de óculos escuros fazendo pose com conjunto esportivo rosa-claro de jaqueta e calça',
    caption: 'conjunto rosa do avesso ao direito. roteiro: shopping, cinema e casquinha. nessa ordem.',
    spots: [{ x: 58, y: 38, slug: 'conjunto-moletom-chiclete' }, { x: 44, y: 17, slug: 'oculos-gatinho-menta' }, { x: 56, y: 66, slug: 'conjunto-plush-lilas' }],
    comments: [{ who: 'patyzinha_2002', text: 'mt diva. o óculos é da loja?' }, { who: 'miguxa_oficial', text: 'parecido com o gatinho Menta ^^' }],
  },
  {
    id: 'estrelas', title: 'estrelinha no jardim', date: 'ter, 13/01/2026 · 18:31', vibe: 'balada-pop', img: estrelas,
    alt: 'Modelo sorrindo sentada num banco branco de jardim, com meias estampadas de estrelas, bota e pulseiras',
    caption: 'bota com estrela + xadrez + miçanga + presilha. sim, tudo junto. sim, funciona.',
    spots: [{ x: 35, y: 80, slug: 'bota-plataforma-choque' }, { x: 64, y: 50, slug: 'pulseira-micanga-arco-iris' }, { x: 64, y: 14, slug: 'xuxinha-cetim-kit' }],
    comments: [{ who: 'bel_miçanga', text: 'a pulseira!!! amei' }, { who: 'rafa_skt', text: 'essa foto é mt anos 2000' }],
  },
  {
    id: 'van', title: 'pé na estrada', date: 'qui, 15/01/2026 · 07:12', vibe: 'axe-praia', img: van,
    alt: 'Modelo com lenço na cabeça e óculos escuros encostada numa van laranja, de top claro e calça jeans flare',
    caption: 'saint-tropez, top clarinho e lenço na cabeça. a van não tem ar-condicionado mas tem estilo.',
    spots: [{ x: 50, y: 77, slug: 'calca-saint-tropez-destroyed' }, { x: 50, y: 53, slug: 'tomara-que-caia-balada' }, { x: 52, y: 41, slug: 'oculos-espelhado-sunset' }],
    comments: [{ who: 'ju_na_praia', text: 'me leva junto!!' }, { who: 'kelly_fashion', text: 'jeans perfeito' }],
  },
  {
    id: 'sol', title: 'sol, óculos e protetor', date: 'sáb, 17/01/2026 · 14:48', vibe: 'axe-praia', img: loira,
    alt: 'Modelo loira de óculos de armação clara e regata rosa sentada num lugar ensolarado com palmeiras',
    caption: 'óculos de armação clarinha e regata pra aguentar o calor de janeiro. esqueci o protetor, não façam isso.',
    spots: [{ x: 54, y: 40, slug: 'oculos-gatinho-menta' }, { x: 56, y: 64, slug: 'top-croche-verao' }],
    comments: [{ who: 'brenda.sol', text: 'q luz linda' }, { who: 'nanda_axé', text: 'saudade do verão de 2003' }],
  },
  {
    id: 'fliperama', title: 'fliperama da Galeria', date: 'seg, 19/01/2026 · 21:03', vibe: 'fotolog-emo', img: maquina,
    alt: 'Modelo de cabelo preto longo com casaco lilás e saia plissada roxa jogando numa máquina de pegar bichinho iluminada de rosa',
    caption: 'gastei 12 fichas e não peguei o ursinho. pelo menos o cardigã salvou a foto.',
    spots: [{ x: 62, y: 55, slug: 'cardiga-cropped-informatica' }, { x: 58, y: 22, slug: 'presilha-borboleta-strass' }, { x: 66, y: 82, slug: 'coturno-fivelas-fotolog' }],
    comments: [{ who: 'mah_emo_forever', text: 'essa luz rosa!!!' }, { who: 'gabi_fliper', text: 'a máquina é roubada kkkk' }],
  },
  {
    id: 'bandeira', title: 'verão com bandeira', date: 'qua, 21/01/2026 · 17:26', vibe: 'axe-praia', img: bandeira,
    alt: 'Modelo loira de óculos escuros enrolada numa bandeira do Brasil na beira da praia',
    caption: 'bandeira nas costas, óculos espelhado e areia até na alma. bora pro trio?',
    spots: [{ x: 52, y: 24, slug: 'oculos-espelhado-sunset' }, { x: 57, y: 48, slug: 'top-croche-laranja' }],
    comments: [{ who: 'tia_do_axé', text: 'brasiiiil' }, { who: 'lukinhas_skt', text: 'foto de capa de revista' }],
  },
];
