/* Boneca estilo "jogo de vestir" dos anos 2000, em SVG.
   Cada peça corresponde a um produto do catálogo (slug). */

export type Slot = 'cabeca' | 'rosto' | 'blusa' | 'casaco' | 'baixo' | 'pes' | 'bolsa' | 'pulso';

export const SLOTS: { id: Slot; label: string; optional: boolean }[] = [
  { id: 'blusa', label: 'blusinha', optional: true },
  { id: 'baixo', label: 'calça', optional: true },
  { id: 'casaco', label: 'casaquinho', optional: true },
  { id: 'pes', label: 'sapato', optional: true },
  { id: 'rosto', label: 'óculos', optional: true },
  { id: 'cabeca', label: 'cabelo', optional: true },
  { id: 'bolsa', label: 'bolsa', optional: true },
  { id: 'pulso', label: 'pulso', optional: true },
];

export const WARDROBE: Record<Slot, { id: string; slug: string; label: string }[]> = {
  blusa: [
    { id: 'babylook', slug: 'baby-look-moranguinho', label: 'baby look Moranguinho' },
    { id: 'lenco', slug: 'top-lenco-ipanema', label: 'top lenço Ipanema' },
    { id: 'onda', slug: 'regata-onda-tropical', label: 'regata Onda Tropical' },
    { id: 'tomara', slug: 'tomara-que-caia-balada', label: 'tomara que caia Balada' },
    { id: 'croche', slug: 'top-croche-verao', label: 'top de crochê Verão' },
  ],
  baixo: [
    { id: 'saint', slug: 'calca-saint-tropez-destroyed', label: 'saint-tropez Destroyed' },
    { id: 'sino', slug: 'calca-boca-de-sino', label: 'boca de sino Fenda' },
    { id: 'baggy', slug: 'calca-baggy-galeria', label: 'baggy Galeria' },
  ],
  casaco: [
    { id: 'cardiga', slug: 'cardiga-cropped-informatica', label: 'cardigã cropped' },
    { id: 'pelucia', slug: 'casaco-pelucia-chiclete', label: 'casaco de pelúcia' },
  ],
  pes: [
    { id: 'tamanco', slug: 'tamanco-plataforma-laje', label: 'tamanco plataforma' },
    { id: 'perola', slug: 'sandalia-perola-debutante', label: 'sandália pérola' },
    { id: 'bota', slug: 'bota-plataforma-choque', label: 'bota Choque' },
    { id: 'coturno', slug: 'coturno-fivelas-fotolog', label: 'coturno de fivelas' },
  ],
  rosto: [
    { id: 'gatinho', slug: 'oculos-gatinho-menta', label: 'óculos gatinho Menta' },
    { id: 'coracao', slug: 'oculos-coracao-paquera', label: 'óculos coração' },
    { id: 'espelhado', slug: 'oculos-espelhado-sunset', label: 'óculos espelhado' },
  ],
  cabeca: [
    { id: 'bone', slug: 'bone-lan-house', label: 'boné Lan House' },
    { id: 'presilha', slug: 'presilha-borboleta-strass', label: 'presilhas borboleta' },
  ],
  bolsa: [
    { id: 'baguete', slug: 'bolsa-baguete-coracao', label: 'baguete Coração' },
    { id: 'transversal', slug: 'bolsa-transversal-faixa', label: 'transversal Faixa' },
  ],
  pulso: [
    { id: 'pulseira', slug: 'pulseira-micanga-arco-iris', label: 'pulseira de miçanga' },
    { id: 'xuxinha', slug: 'xuxinha-cetim-kit', label: 'xuxinha de cetim' },
  ],
};

export const SKINS = ['#ffe1cf', '#f3c4a2', '#d89d74', '#a86f4b', '#6c452f'];
export const HAIR_COLORS = [
  { c: '#2a1a24', label: 'preto' },
  { c: '#6b3e24', label: 'castanho' },
  { c: '#f1cd78', label: 'loiro' },
  { c: '#ff8fcb', label: 'rosa' },
  { c: '#6fa9f5', label: 'azul emo' },
];
export const HAIR_STYLES = [
  { id: 'liso', label: 'liso com franja' },
  { id: 'coque', label: 'dois coquinhos' },
  { id: 'chanel', label: 'chanel' },
];

export type Outfit = Partial<Record<Slot, string | null>>;
export type Look = { skin: number; hair: string; hairColor: number; outfit: Outfit };

const K = '#2b1638';
const SW = 3;
const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)));
  return `#${((f(n >> 16) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).padStart(6, '0')}`;
};

const ARM_L = 'M108 178 Q88 252 80 326';
const ARM_R = 'M192 178 Q212 252 220 326';
const SLEEVE_L_SHORT = 'M108 178 Q101 200 97 214';
const SLEEVE_R_SHORT = 'M192 178 Q199 200 203 214';

function Arm({ d, color, w = 22 }: { d: string; color: string; w?: number }) {
  return (
    <>
      <path d={d} stroke={K} stroke-width={w + SW * 2} stroke-linecap="round" fill="none" />
      <path d={d} stroke={color} stroke-width={w} stroke-linecap="round" fill="none" />
    </>
  );
}

const LEG_L = 'M106 316 C104 380 114 430 120 470 L126 548 L144 548 L146 470 C150 420 150 360 150 330 Z';
const LEG_R = 'M194 316 C196 380 186 430 180 470 L174 548 L156 548 L154 470 C150 420 150 360 150 330 Z';

function Hair({ style, color, part }: { style: string; color: string; part: 'back' | 'front' }) {
  const dark = shade(color, -40);
  if (style === 'coque') {
    return part === 'back' ? (
      <g stroke={K} stroke-width={SW}>
        <circle cx="112" cy="50" r="22" fill={color} />
        <circle cx="188" cy="50" r="22" fill={color} />
        <path d="M104 44 Q112 36 122 42 M180 42 Q188 36 196 44" stroke={dark} fill="none" />
      </g>
    ) : (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M110 100 Q104 44 150 42 Q196 44 190 100 Q182 70 162 62 L150 76 L140 62 Q118 70 110 100 Z" fill={color} />
        <path d="M122 84 Q126 72 136 66" stroke={shade(color, 50)} stroke-width="3" fill="none" stroke-linecap="round" />
      </g>
    );
  }
  if (style === 'chanel') {
    return part === 'back' ? (
      <path d="M102 96 Q98 34 150 34 Q202 34 198 96 L200 156 Q176 166 150 162 Q124 166 100 156 Z" fill={color} stroke={K} stroke-width={SW} stroke-linejoin="round" />
    ) : (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M110 90 L110 62 Q150 36 190 62 L190 90 L180 90 L176 76 L166 88 L160 76 L150 88 L140 76 L134 88 L124 76 L120 90 Z" fill={color} />
        <path d="M128 56 Q142 48 160 48" stroke={shade(color, 55)} stroke-width="3" fill="none" stroke-linecap="round" />
      </g>
    );
  }
  return part === 'back' ? (
    <path d="M108 82 Q100 28 150 32 Q200 28 192 82 L204 212 Q186 226 172 206 L168 150 L132 150 L128 206 Q114 226 96 212 Z" fill={color} stroke={K} stroke-width={SW} stroke-linejoin="round" />
  ) : (
    <g stroke={K} stroke-width={SW} stroke-linejoin="round">
      <path d="M110 104 Q104 42 152 40 Q194 42 190 96 Q178 66 150 60 Q134 80 110 104 Z" fill={color} />
      <path d="M130 58 Q150 48 172 54" stroke={shade(color, 55)} stroke-width="3" fill="none" stroke-linecap="round" />
    </g>
  );
}

function Face({ skin }: { skin: string }) {
  return (
    <g>
      <ellipse cx="111" cy="100" rx="7" ry="10" fill={skin} stroke={K} stroke-width={SW} />
      <ellipse cx="189" cy="100" rx="7" ry="10" fill={skin} stroke={K} stroke-width={SW} />
      <ellipse cx="150" cy="94" rx="39" ry="45" fill={skin} stroke={K} stroke-width={SW} />
      <g>
        <ellipse cx="134" cy="98" rx="8.5" ry="10.5" fill="#fff" stroke={K} stroke-width="2" />
        <ellipse cx="166" cy="98" rx="8.5" ry="10.5" fill="#fff" stroke={K} stroke-width="2" />
        <ellipse cx="135" cy="100" rx="5.5" ry="7.5" fill="#5b3a6e" />
        <ellipse cx="165" cy="100" rx="5.5" ry="7.5" fill="#5b3a6e" />
        <circle cx="137" cy="96" r="2.4" fill="#fff" />
        <circle cx="167" cy="96" r="2.4" fill="#fff" />
        <path d="M124 90 L120 86 M126 88 L124 83 M176 90 L180 86 M174 88 L176 83" stroke={K} stroke-width="2" stroke-linecap="round" />
        <path d="M125 82 Q134 77 142 81 M158 81 Q166 77 175 82" stroke={shade(skin, -90)} stroke-width="2.4" fill="none" stroke-linecap="round" />
      </g>
      <circle cx="122" cy="114" r="6" fill="#ff8fb8" opacity=".45" />
      <circle cx="178" cy="114" r="6" fill="#ff8fb8" opacity=".45" />
      <path d="M149 106 Q146 112 151 113" stroke={shade(skin, -60)} stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M140 122 Q150 118 160 122 Q150 131 140 122 Z" fill="#ff5fae" stroke={K} stroke-width="2" stroke-linejoin="round" />
      <path d="M145 123 Q149 122 152 123" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8" />
    </g>
  );
}

function Top({ id }: { id: string }) {
  switch (id) {
    case 'babylook':
      return (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d="M122 160 L178 160 Q196 162 197 180 L188 262 L112 262 L103 180 Q104 162 122 160 Z" fill="#fff" />
          <path d="M130 161 Q150 180 170 161" stroke="#ff7ac6" stroke-width="6" fill="none" />
          <g stroke="none">
            <path d="M150 196 Q140 196 140 206 Q142 218 150 222 Q158 218 160 206 Q160 196 150 196 Z" fill="#ff4f7b" />
            <path d="M144 196 L150 190 L156 196 Z" fill="#6fd35f" />
            <circle cx="146" cy="206" r="1.2" fill="#fff" /><circle cx="154" cy="210" r="1.2" fill="#fff" /><circle cx="150" cy="214" r="1.2" fill="#fff" />
          </g>
          <text x="150" y="244" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#ff3fa4" stroke="none">miguxa</text>
        </g>
      );
    case 'lenco':
      return (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d="M140 140 L126 180 M160 140 L174 180" stroke="#fff" stroke-width="5" />
          <path d="M140 140 L126 180 M160 140 L174 180" stroke={K} stroke-width="1.5" fill="none" />
          <path d="M108 178 Q150 170 192 178 L150 270 Z" fill="#fff" />
          <g stroke="none" fill="#ff3fa4">
            <circle cx="128" cy="186" r="3" /><circle cx="150" cy="184" r="3" /><circle cx="172" cy="186" r="3" />
            <circle cx="140" cy="206" r="3" /><circle cx="160" cy="206" r="3" /><circle cx="150" cy="228" r="3" />
          </g>
          <path d="M116 184 Q150 176 184 184" stroke="#ff7ac6" stroke-width="3" fill="none" stroke-dasharray="4 4" />
        </g>
      );
    case 'onda':
      return (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <defs><clipPath id="clip-onda"><path d="M128 148 L172 148 L192 196 L188 254 L112 254 L108 196 Z" /></clipPath></defs>
          <path d="M140 130 L128 150 M160 130 L172 150" stroke={K} stroke-width="2.4" />
          <path d="M128 148 L172 148 L192 196 L188 254 L112 254 L108 196 Z" fill="#fff6e6" />
          <g clip-path="url(#clip-onda)" stroke-width="7" fill="none" stroke-linejoin="miter">
            <path d="M100 176 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#e8433f" />
            <path d="M100 198 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#3b7fd9" />
            <path d="M100 220 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#e8433f" />
            <path d="M100 242 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#3b7fd9" />
          </g>
          <path d="M128 148 L172 148 L192 196 L188 254 L112 254 L108 196 Z" fill="none" />
        </g>
      );
    case 'tomara':
      return (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d="M104 194 Q150 188 196 194 L189 256 L111 256 Z" fill="#fff" />
          <g stroke="#e4dcec" stroke-width="2">
            {[118, 130, 142, 154, 166, 178].map((x) => <path d={`M${x} 198 L${x - 1} 252`} />)}
          </g>
          <path d="M104 194 Q150 188 196 194 L189 256 L111 256 Z" fill="none" />
        </g>
      );
    case 'croche':
      return (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d="M140 138 L120 184 M160 138 L180 184" stroke={K} stroke-width="2.4" />
          <defs><linearGradient id="g-croche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b7fd9" /><stop offset="1" stop-color="#b8e3ff" /></linearGradient></defs>
          <path d="M110 186 Q128 174 150 204 Q172 174 190 186 L186 240 Q150 250 114 240 Z" fill="url(#g-croche)" />
          <g fill="#fff" stroke="none" opacity=".85">
            {[[124, 200], [138, 214], [162, 214], [176, 200], [128, 226], [150, 228], [172, 226]].map(([x, y]) => <circle cx={x} cy={y} r="2.6" />)}
          </g>
          <path d="M114 240 Q150 250 186 240" stroke={K} fill="none" stroke-dasharray="2 5" stroke-linecap="round" stroke-width="4" />
        </g>
      );
  }
  return null;
}

function Sleeves({ top, outer }: { top?: string | null; outer?: string | null }) {
  if (outer === 'cardiga') return <><Arm d={ARM_L} color="#b8e0ff" w={28} /><Arm d={ARM_R} color="#b8e0ff" w={28} /></>;
  if (outer === 'pelucia') return (
    <>
      <Arm d={ARM_L} color="#ffb3dc" w={40} /><Arm d={ARM_R} color="#ffb3dc" w={40} />
      <path d={ARM_L} stroke="#ffd6ee" stroke-width="10" stroke-dasharray="1 12" stroke-linecap="round" fill="none" />
      <path d={ARM_R} stroke="#ffd6ee" stroke-width="10" stroke-dasharray="1 12" stroke-linecap="round" fill="none" />
    </>
  );
  if (top === 'babylook') return <><Arm d={SLEEVE_L_SHORT} color="#ff9fd4" w={30} /><Arm d={SLEEVE_R_SHORT} color="#ff9fd4" w={30} /></>;
  return null;
}

function Outer({ id }: { id: string }) {
  if (id === 'cardiga') {
    return (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M104 178 Q106 160 126 158 L144 160 L142 266 L114 266 Z" fill="#b8e0ff" />
        <path d="M196 178 Q194 160 174 158 L156 160 L158 266 L186 266 Z" fill="#b8e0ff" />
        <g stroke="#8cc7f5" stroke-width="2">{[118, 126, 134].map((x) => <path d={`M${x} 172 L${x - 2} 262`} />)}{[166, 174, 182].map((x) => <path d={`M${x} 172 L${x + 2} 262`} />)}</g>
        <path d="M112 258 L144 258 M156 258 L188 258" stroke={K} stroke-width="2" />
        {[188, 212, 236].map((y) => <circle cx="139" cy={y} r="4" fill="#fff" stroke={K} stroke-width="1.6" />)}
      </g>
    );
  }
  return (
    <g stroke={K} stroke-width={SW} stroke-linejoin="round">
      <path d="M96 176 Q100 150 130 150 L146 156 L146 336 L98 340 Z" fill="#ffb3dc" />
      <path d="M204 176 Q200 150 170 150 L154 156 L154 336 L202 340 Z" fill="#ffb3dc" />
      <g fill="#ffd6ee" stroke="none">
        {[[112, 190], [128, 214], [110, 244], [130, 272], [114, 304], [186, 190], [170, 214], [188, 244], [168, 272], [184, 304]].map(([x, y]) => <circle cx={x} cy={y} r="7" />)}
      </g>
      <path d="M98 340 L146 336 M154 336 L202 340" stroke="#ff7ac6" stroke-width="8" stroke-dasharray="2 8" stroke-linecap="round" />
    </g>
  );
}

function Bottom({ id }: { id: string }) {
  const flareL = 'M106 300 L150 300 L150 334 C150 380 150 420 148 470 L148 558 L102 558 L116 470 C112 430 104 380 106 318 Z';
  const flareR = 'M194 300 L150 300 L150 334 C150 380 150 420 152 470 L152 558 L198 558 L184 470 C188 430 196 380 194 318 Z';
  if (id === 'baggy') {
    return (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M104 298 L196 298 L200 336 L204 560 L156 560 L150 350 L144 560 L96 560 L100 336 Z" fill="#b7d7f2" />
        <path d="M106 312 L194 312" stroke="#8ab9e3" stroke-width="2" />
        <path d="M124 330 L120 548 M176 330 L180 548" stroke="#8ab9e3" stroke-width="2" stroke-dasharray="5 4" />
        <path d="M114 430 q8 -4 16 0 M170 440 q8 -4 16 0" stroke="#fff" stroke-width="3" fill="none" />
      </g>
    );
  }
  const fill = id === 'sino' ? '#3d5a9e' : '#9ccaf0';
  const seam = id === 'sino' ? '#6f8fd0' : '#6fa6d8';
  return (
    <g stroke={K} stroke-width={SW} stroke-linejoin="round">
      <path d={flareL} fill={fill} />
      <path d={flareR} fill={fill} />
      <path d="M106 312 L194 312" stroke={seam} stroke-width="2" />
      <path d="M126 322 C124 400 128 460 124 552 M174 322 C176 400 172 460 176 552" stroke={seam} stroke-width="2" stroke-dasharray="5 4" fill="none" />
      {id === 'saint' && (
        <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M120 420 l6 -3 l6 3 l6 -3 M162 428 l6 -3 l6 3 l6 -3" />
          <path d="M122 432 l20 0 M164 440 l18 0" stroke-width="2" />
        </g>
      )}
      {id === 'sino' && <path d="M102 558 L110 536 L118 558 M198 558 L190 536 L182 558" fill="#fbf6ff" stroke={K} stroke-width="2" />}
    </g>
  );
}

function Shoes({ id }: { id: string }) {
  const pair = (fn: (x: number, flip: number) => any) => <>{fn(134, 1)}{fn(166, -1)}</>;
  switch (id) {
    case 'tamanco':
      return pair((x) => (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <rect x={x - 20} y="556" width="40" height="20" rx="5" fill="#f1dcb8" />
          <path d={`M${x - 16} 556 L${x + 12} 540 M${x + 16} 556 L${x - 12} 540`} stroke="#8a2a3c" stroke-width="7" stroke-linecap="round" />
        </g>
      ));
    case 'perola':
      return pair((x) => (
        <g stroke={K} stroke-width="2.4" stroke-linejoin="round">
          <path d={`M${x - 18} 560 Q${x} 546 ${x + 18} 560 L${x + 18} 568 L${x - 18} 568 Z`} fill="#fff" />
          <rect x={x - 4} y="566" width="8" height="12" fill="#fff" />
          <g fill="#fff" stroke="#c9b9d6" stroke-width="1">{[-12, -6, 0, 6, 12].map((dx) => <circle cx={x + dx} cy="556" r="3" />)}</g>
          <path d={`M${x - 8} 546 L${x} 550 L${x + 8} 546 L${x + 8} 554 L${x} 550 L${x - 8} 554 Z`} fill="#e3e6f0" />
        </g>
      ));
    case 'bota':
      return pair((x) => (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d={`M${x - 14} 470 L${x + 14} 470 L${x + 16} 550 L${x - 16} 550 Z`} fill="#ff3fa4" />
          <rect x={x - 22} y="548" width="44" height="28" rx="6" fill="#ff3fa4" />
          <path d={`M${x - 20} 568 L${x + 20} 568`} stroke="#b0126a" stroke-width="3" />
          <path d={`M${x - 8} 480 L${x - 8} 540`} stroke="#ffc4e6" stroke-width="4" stroke-linecap="round" />
        </g>
      ));
    case 'coturno':
      return pair((x) => (
        <g stroke={K} stroke-width={SW} stroke-linejoin="round">
          <path d={`M${x - 15} 470 L${x + 15} 470 L${x + 17} 550 L${x - 17} 550 Z`} fill="#2d2433" />
          <rect x={x - 22} y="548" width="44" height="26" rx="5" fill="#1c1622" />
          <g fill="#d9dce6" stroke={K} stroke-width="1.4">{[486, 506, 526].map((y) => <rect x={x - 12} y={y} width="24" height="6" rx="1" />)}</g>
        </g>
      ));
  }
  return null;
}

function Glasses({ id }: { id: string }) {
  if (id === 'gatinho') {
    return (
      <g stroke={K} stroke-width="3" stroke-linejoin="round">
        <path d="M116 92 Q118 84 146 88 Q146 110 132 110 Q116 108 116 92 Z" fill="#7de3c4" fill-opacity=".8" />
        <path d="M184 92 Q182 84 154 88 Q154 110 168 110 Q184 108 184 92 Z" fill="#7de3c4" fill-opacity=".8" />
        <path d="M116 92 L108 84 M184 92 L192 84 M146 92 Q150 88 154 92" fill="none" />
      </g>
    );
  }
  if (id === 'coracao') {
    const h = (cx: number) => `M${cx} 110 C${cx - 16} 100 ${cx - 16} 86 ${cx - 8} 86 C${cx - 3} 86 ${cx} 90 ${cx} 92 C${cx} 90 ${cx + 3} 86 ${cx + 8} 86 C${cx + 16} 86 ${cx + 16} 100 ${cx} 110 Z`;
    return (
      <g stroke="#fff" stroke-width="4" stroke-linejoin="round">
        <path d={h(133)} fill="#b0126a" fill-opacity=".85" />
        <path d={h(167)} fill="#b0126a" fill-opacity=".85" />
        <path d={h(133)} fill="none" stroke={K} stroke-width="1.5" />
        <path d={h(167)} fill="none" stroke={K} stroke-width="1.5" />
        <path d="M145 92 Q150 88 155 92" stroke={K} stroke-width="2" fill="none" />
      </g>
    );
  }
  return (
    <g stroke={K} stroke-width="2.6">
      <defs><linearGradient id="g-mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd15c" /><stop offset=".5" stop-color="#ff7ac6" /><stop offset="1" stop-color="#ff3fa4" /></linearGradient></defs>
      <circle cx="133" cy="98" r="13" fill="url(#g-mirror)" />
      <circle cx="167" cy="98" r="13" fill="url(#g-mirror)" />
      <path d="M146 94 Q150 90 154 94 M144 88 L156 88 M120 96 L110 92 M180 96 L190 92" fill="none" />
      <path d="M126 92 l6 -3" stroke="#fff" stroke-width="3" stroke-linecap="round" />
      <path d="M160 92 l6 -3" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    </g>
  );
}

function HeadAcc({ id }: { id: string }) {
  if (id === 'bone') {
    return (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M106 74 Q108 26 150 26 Q192 26 194 74 Z" fill="#ffc4e0" />
        <path d="M150 26 L150 74" stroke="#f59ac7" stroke-width="2" />
        <path d="M104 72 Q150 84 214 64 Q218 78 198 84 Q150 96 104 84 Z" fill="#ff9fd0" />
        <circle cx="150" cy="28" r="4" fill="#ff9fd0" />
      </g>
    );
  }
  const bf = (x: number, y: number, s: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={K} stroke-width={SW / s * 0.7}>
      <path d="M0 0 C-17 -34 -47 -36 -44 -10 C-42 7 -20 10 0 0Z" fill="#e3e6f0" />
      <path d="M0 0 C17 -34 47 -36 44 -10 C42 7 20 10 0 0Z" fill="#e3e6f0" />
      <path d="M0 3 C-19 7 -37 27 -26 36 C-15 43 -3 25 0 3Z" fill="#c7b3ff" />
      <path d="M0 3 C19 7 37 27 26 36 C15 43 3 25 0 3Z" fill="#c7b3ff" />
      <circle cx="-22" cy="-14" r="5" fill="#fff" stroke="none" /><circle cx="22" cy="-14" r="5" fill="#fff" stroke="none" />
    </g>
  );
  return <g>{bf(118, 66, 0.26, -30)}{bf(132, 50, 0.22, -12)}{bf(150, 44, 0.2, 6)}</g>;
}

function Bag({ id }: { id: string }) {
  if (id === 'baguete') {
    return (
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <path d="M196 180 Q222 230 222 282" stroke="#c9ccd8" stroke-width="4" fill="none" stroke-dasharray="3 3" />
        <rect x="194" y="276" width="56" height="30" rx="8" fill="#fff" />
        <rect x="214" y="284" width="14" height="10" rx="2" fill="#e3e6f0" />
        <path d="M232 306 L236 320" stroke="#b9bdcc" stroke-width="2" />
        <path d="M236 330 C228 324 228 318 232 316 C234 315 236 316 236 318 C236 316 238 315 240 316 C244 318 244 324 236 330 Z" fill="#ff3fa4" stroke-width="1.6" />
      </g>
    );
  }
  return (
    <g stroke={K} stroke-width={SW} stroke-linejoin="round">
      <path d="M116 168 L204 300" stroke="#c9ccd8" stroke-width="4" stroke-dasharray="4 3" />
      <rect x="182" y="292" width="56" height="40" rx="6" fill="#ffc9d9" />
      <path d="M182 318 L238 304 L238 312 L182 326 Z" fill="#ffe15c" stroke-width="1.6" />
    </g>
  );
}

function Wrist({ id }: { id: string }) {
  if (id === 'xuxinha') {
    return (
      <g stroke={K} stroke-width="2.4">
        <ellipse cx="81" cy="316" rx="15" ry="8" fill="#ff9fd4" />
        <path d="M68 314 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0" stroke="#ffd6ee" stroke-width="2.4" fill="none" />
      </g>
    );
  }
  const cols = ['#ff3fa4', '#ffd15c', '#6fd35f', '#3b7fd9', '#c7b3ff', '#ff7a3d'];
  return <g stroke={K} stroke-width="1.4">{cols.map((c, i) => <circle cx={69 + i * 5} cy={316 + (i % 2)} r="3.6" fill={c} />)}</g>;
}

export function Doll({ look, class: cls, title }: { look: Look; class?: string; title?: string }) {
  const skin = SKINS[look.skin] ?? SKINS[1];
  const hair = HAIR_COLORS[look.hairColor]?.c ?? HAIR_COLORS[0].c;
  const o = look.outfit;
  return (
    <svg viewBox="0 0 300 600" class={cls} role="img" aria-label={title ?? 'boneca vestindo o look montado'}>
      <ellipse cx="150" cy="580" rx="84" ry="12" fill="#2b1638" opacity=".12" />
      <Hair style={look.hair} color={hair} part="back" />
      {/* corpo */}
      <g stroke={K} stroke-width={SW} stroke-linejoin="round">
        <rect x="137" y="126" width="26" height="40" fill={skin} />
        <path d={LEG_L} fill={skin} />
        <path d={LEG_R} fill={skin} />
        <ellipse cx="134" cy="556" rx="16" ry="8" fill={skin} />
        <ellipse cx="166" cy="556" rx="16" ry="8" fill={skin} />
      </g>
      <Arm d={ARM_L} color={skin} />
      <Arm d={ARM_R} color={skin} />
      <circle cx="79" cy="336" r="11" fill={skin} stroke={K} stroke-width={SW} />
      <circle cx="221" cy="336" r="11" fill={skin} stroke={K} stroke-width={SW} />
      <path d="M124 158 L176 158 Q196 160 198 180 L184 262 Q181 278 190 300 L194 322 L106 322 L110 300 Q119 278 116 262 L102 180 Q104 160 124 158 Z" fill={skin} stroke={K} stroke-width={SW} stroke-linejoin="round" />
      <path d="M146 286 q4 3 8 0" stroke={shade(skin, -60)} stroke-width="2" fill="none" stroke-linecap="round" />
      {/* roupa de baixo básica */}
      <path d="M106 300 L194 300 L196 344 L156 344 L150 334 L144 344 L104 344 Z" fill="#e9e1f2" stroke={K} stroke-width={SW} stroke-linejoin="round" />
      {!o.blusa && <path d="M118 196 Q150 190 182 196 L184 236 L116 236 Z" fill="#e9e1f2" stroke={K} stroke-width={SW} stroke-linejoin="round" />}

      {o.pes && <Shoes id={o.pes} />}
      {o.baixo && <Bottom id={o.baixo} />}
      {o.blusa && <Top id={o.blusa} />}
      {o.pulso && <Wrist id={o.pulso} />}
      {o.casaco && <Outer id={o.casaco} />}
      <Sleeves top={o.blusa} outer={o.casaco} />
      {o.casaco && (
        <>
          <circle cx="79" cy="336" r="11" fill={skin} stroke={K} stroke-width={SW} />
          <circle cx="221" cy="336" r="11" fill={skin} stroke={K} stroke-width={SW} />
        </>
      )}
      {o.bolsa && <Bag id={o.bolsa} />}
      <Face skin={skin} />
      <Hair style={look.hair} color={hair} part="front" />
      {o.rosto && <Glasses id={o.rosto} />}
      {o.cabeca && <HeadAcc id={o.cabeca} />}
    </svg>
  );
}

export const PRESETS: { name: string; look: Look }[] = [
  { name: 'patricinha de shopping', look: { skin: 0, hair: 'liso', hairColor: 2, outfit: { blusa: 'babylook', baixo: 'saint', pes: 'perola', rosto: 'coracao', bolsa: 'baguete', cabeca: 'presilha' } } },
  { name: 'axé na laje', look: { skin: 3, hair: 'coque', hairColor: 0, outfit: { blusa: 'croche', baixo: 'sino', pes: 'tamanco', rosto: 'espelhado', pulso: 'pulseira' } } },
  { name: 'emo de fotolog', look: { skin: 1, hair: 'chanel', hairColor: 4, outfit: { blusa: 'tomara', casaco: 'cardiga', baixo: 'sino', pes: 'coturno', cabeca: 'presilha' } } },
  { name: 'skatista da Galeria', look: { skin: 2, hair: 'liso', hairColor: 1, outfit: { blusa: 'onda', baixo: 'baggy', pes: 'tamanco', cabeca: 'bone', bolsa: 'transversal', pulso: 'xuxinha' } } },
  { name: 'pop star de clipe', look: { skin: 4, hair: 'coque', hairColor: 3, outfit: { blusa: 'lenco', casaco: 'pelucia', baixo: 'saint', pes: 'bota', rosto: 'gatinho' } } },
];
