/* Sistema gráfico feito em código: ícones pixel 12×12 e stickers SVG.
   Retornam strings de SVG para servir tanto Astro (set:html) quanto Preact. */

const PAL: Record<string, string> = {
  k: '#2b1638', p: '#ff7ac6', r: '#ff3fa4', l: '#c7b3ff', b: '#a8daff',
  w: '#ffffff', y: '#fff08a', g: '#6fd35f', m: '#9ef0d0', d: '#7c5ce0',
};

const PIX: Record<string, string[]> = {
  home: ['.....kk.....', '....kppk....', '...kppppk...', '..kppppppk..', '.kppppppppk.', 'kkkkkkkkkkkk', '.kwwwwwwwwk.', '.kwbbwwllwk.', '.kwbbwwllwk.', '.kwwwwwllwk.', '.kwwwwwllwk.', '.kkkkkkkkkk.'],
  star: ['.....kk.....', '....kyyk....', '....kywk....', 'kkkkkyykkkkk', 'kyyyyyyyyyyk', '.kyyyyyyyyk.', '..kyyyyyyk..', '..kyyyyyyk..', '.kyyykkyyyk.', '.kyyk..kyyk.', 'kyyk....kyyk', 'kkk......kkk'],
  dress: ['...kk..kk...', '...kpkkpk...', '...kppppk...', '....kppk....', '...kppppk...', '..kppwpppk..', '..kpppppwk..', '.kppwpppppk.', '.kpppppwppk.', 'kppppppppppk', 'kpwpppppwppk', 'kkkkkkkkkkkk'],
  camera: ['............', '...kkkk.....', 'kkkllllkkkkk', 'kwwwwwwwwwyk', 'kwwwkkkkwwwk', 'kwwkbbbbkwwk', 'kwwkbwbbkwwk', 'kwwkbbbbkwwk', 'kwwwkkkkwwwk', 'kllllllllllk', 'kkkkkkkkkkkk', '............'],
  heart: ['............', '.kkk....kkk.', 'kpppk..kpppk', 'kpwppkkppppk', 'kpwppppppppk', 'kppppppppppk', '.kppppppppk.', '..kppppppk..', '...kppppk...', '....kppk....', '.....kk.....', '............'],
  mail: ['............', '............', 'kkkkkkkkkkkk', 'kkwwwwwwwwkk', 'kwkwwwwwwkwk', 'kwwkwwwwkwwk', 'kwwwkppkwwwk', 'kwwkwkkwkwwk', 'kwkwwwwwwkwk', 'kkwwwwwwwwkk', 'kkkkkkkkkkkk', '............'],
  bag: ['....kkkk....', '...k....k...', '...k....k...', 'kkkkkkkkkkkk', 'kllllllllllk', 'klwllllllllk', 'klwllllllllk', 'kllllppllllk', 'klllpppplllk', 'kllllppllllk', 'kllllllllllk', 'kkkkkkkkkkkk'],
  search: ['..kkkk......', '.kbbbbk.....', 'kbwbbbbk....', 'kbwbbbbk....', 'kbbbbbbk....', 'kbbbbbbk....', '.kbbbbk.....', '..kkkkkk....', '......kkk...', '.......kkk..', '........kkk.', '.........kk.'],
  music: ['....kkkkkkkk', '....kppppppk', '....kkkkkkkk', '....k......k', '....k......k', '....k......k', '....k......k', '.kkkk...kkkk', 'kpppk..kpppk', 'kpppk..kpppk', '.kkk....kkk.', '............'],
  smile: ['...kkkkkk...', '..kyyyyyyk..', '.kyyyyyyyyk.', 'kyykyyyykyyk', 'kyykyyyykyyk', 'kyyyyyyyyyyk', 'kyyyyyyyyyyk', 'kykyyyyyykyk', 'kyykkkkkkyyk', '.kyyyyyyyyk.', '..kyyyyyyk..', '...kkkkkk...'],
  monitor: ['kkkkkkkkkkkk', 'kbbbbbbbbbbk', 'kbwbbbbbbbbk', 'kbbbbbpbbbbk', 'kbbbbpppbbbk', 'kbbbbbpbbbbk', 'kbbbbbbbbbbk', 'kkkkkkkkkkkk', '....kllk....', '....kllk....', '..kllllllk..', '..kkkkkkkk..'],
  power: ['.....kk.....', '..kk.kk.kk..', '.kpk.kk.kpk.', 'kpk..kk..kpk', 'kpk..kk..kpk', 'kpk..kk..kpk', 'kpk......kpk', 'kppk....kppk', '.kppkkkkppk.', '..kppppppk..', '...kkkkkk...', '............'],
  sparkle: ['.....k......', '.....k......', '....kyk.....', '....kyk.....', '...kywyk....', 'kkkyywyykkk.', '...kywyk....', '....kyk.....', '....kyk.....', '.....k......', '.....k......', '............'],
  shirt: ['...kk..kk...', '.kkpkkkkpkk.', 'kppppppppppk', 'kppppppppppk', 'kkkppppppkkk', '..kppppppk..', '..kpwppppk..', '..kppppppk..', '..kppppppk..', '..kppppppk..', '..kkkkkkkk..', '............'],
  jeans: ['.kkkkkkkkkk.', '.kbbbbbbbbk.', '.kbkbbbbkbk.', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.kbbbkkbbbk.', '.kbbbkkbbbk.', 'kbbbk..kbbbk', 'kbbbk..kbbbk', 'kbwbk..kbwbk', 'kbbbk..kbbbk', 'kkkkk..kkkkk'],
  boot: ['..kkkkk.....', '..kpppk.....', '..kpwpk.....', '..kpppk.....', '..kpppk.....', '..kpppk.....', '..kppppkk...', '..kpppppk...', '..kppppppkk.', '..kpppppppk.', '..kkkkkkkkk.', '..kk....kk..'],
  folder: ['............', '.kkkk.......', 'kyyyyk......', 'kyyyykkkkkkk', 'kyyyyyyyyyyk', 'kywwwwwwwwyk', 'kyyyyyyyyyyk', 'kyyyyyyyyyyk', 'kyyyyyyyyyyk', 'kyyyyyyyyyyk', 'kkkkkkkkkkkk', '............'],
  trash: ['....kkkk....', 'kkkkkkkkkkkk', 'kllllllllllk', 'kkkkkkkkkkkk', '.kwlwlwlwlk.', '.kwlwlwlwlk.', '.kwlwlwlwlk.', '.kwlwlwlwlk.', '.kwlwlwlwlk.', '.kwlwlwlwlk.', '.kkkkkkkkkk.', '............'],
  msn: ['..kkk...kkk.', '.kgggk.kbbbk', '.kgggk.kbbbk', '..kkk...kkk.', '.kkkkk.kkkkk', 'kgggggkbbbbk', 'kgggggkbbbbk', 'kgggggkbbbbk', 'kkkkkkkkkkkk', '............', '............', '............'],
  disc: ['...kkkkkk...', '..kllbbllk..', '.klwbbbbllk.', 'klwbbppbbllk', 'klbbpkkpbblk', 'klbpk..kpblk', 'klbpk..kpblk', 'klbbpkkpbblk', 'kllbbppbbwlk', '.kllbbbbwlk.', '..kllbblk...', '...kkkkkk...'],
};

export type PixelName = keyof typeof PIX;

export function pixel(name: PixelName | string, size = 16, label?: string) {
  const rows = PIX[name] ?? PIX.sparkle;
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c === '.') return;
      paths[c] = (paths[c] ?? '') + `M${x} ${y}h1v1h-1z`;
    });
  });
  const body = Object.entries(paths).map(([c, d]) => `<path fill="${PAL[c]}" d="${d}"/>`).join('');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg ${a11y} width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges">${body}</svg>`;
}

let uid = 0;
const id = (p: string) => `${p}${++uid}`;

export type StickerName = 'butterfly' | 'star' | 'star-lilac' | 'star-pink' | 'sparkle' | 'cd' | 'heart' | 'phone' | 'lips' | 'envelope' | 'tamagotchi' | 'cursor' | 'smiley' | 'flower';

export function sticker(name: StickerName) {
  const INK = '#2b1638';
  switch (name) {
    case 'butterfly': {
      const g = id('bf');
      const wingL = 'M50 40C33 4 3 2 6 28c2 17 24 20 44 12Z';
      const lowL = 'M50 43c-19 4-37 24-26 33 11 7 23-11 26-33Z';
      return `<svg viewBox="0 0 100 82" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd1ec"/><stop offset=".55" stop-color="#ff7ac6"/><stop offset="1" stop-color="#c7b3ff"/></linearGradient></defs>
      <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" fill="url(#${g})"><path d="${wingL}"/><path d="${lowL}"/><path d="${wingL}" transform="matrix(-1 0 0 1 100 0)"/><path d="${lowL}" transform="matrix(-1 0 0 1 100 0)"/></g>
      <g fill="#fff" opacity=".9"><ellipse cx="22" cy="20" rx="7" ry="4" transform="rotate(-25 22 20)"/><ellipse cx="78" cy="20" rx="7" ry="4" transform="rotate(25 78 20)"/><circle cx="32" cy="62" r="3"/><circle cx="68" cy="62" r="3"/></g>
      <rect x="46.5" y="26" width="7" height="42" rx="3.5" fill="${INK}"/><path d="M48 28C45 18 40 12 34 9M52 28c3-10 8-16 14-19" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
    }
    case 'star':
    case 'star-lilac':
    case 'star-pink': {
      const g = id('st');
      const stops = name === 'star'
        ? '<stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e3e6f0"/><stop offset=".55" stop-color="#9ea3b8"/><stop offset=".72" stop-color="#f4f5fb"/><stop offset="1" stop-color="#b8bccb"/>'
        : name === 'star-lilac'
          ? '<stop offset="0" stop-color="#f3eeff"/><stop offset=".45" stop-color="#b9a2ff"/><stop offset=".6" stop-color="#7c5ce0"/><stop offset="1" stop-color="#d9ccff"/>'
          : '<stop offset="0" stop-color="#ffe3f3"/><stop offset=".45" stop-color="#ff9fd4"/><stop offset=".6" stop-color="#ff3fa4"/><stop offset="1" stop-color="#ffc4e6"/>';
      return `<svg viewBox="0 0 100 96" aria-hidden="true"><defs><linearGradient id="${g}" x1=".15" y1="0" x2=".85" y2="1">${stops}</linearGradient></defs>
      <path d="M50 4 61.8 33.8 93.7 35.8 69 56.2 77 87.2 50 70 23 87.2 31 56.2 6.3 35.8 38.2 33.8Z" fill="url(#${g})" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 24 50 12l3 8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="36" cy="44" r="3.4" fill="#fff"/></svg>`;
    }
    case 'sparkle':
      return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2C54 38 62 46 98 50 62 54 54 62 50 98 46 62 38 54 2 50 38 46 46 38 50 2Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
    case 'cd': {
      const a = id('cda'), b = id('cdb'), c = id('cdc');
      return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
      <radialGradient id="${a}"><stop offset=".15" stop-color="#f7f7fb"/><stop offset="1" stop-color="#c9ccd8"/></radialGradient>
      <linearGradient id="${b}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9fd4" stop-opacity=".0"/><stop offset=".3" stop-color="#ff9fd4" stop-opacity=".75"/><stop offset=".45" stop-color="#fff38a" stop-opacity=".7"/><stop offset=".6" stop-color="#9ef0d0" stop-opacity=".7"/><stop offset=".75" stop-color="#a8daff" stop-opacity=".8"/><stop offset="1" stop-color="#c7b3ff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${c}" x1="1" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#c7b3ff" stop-opacity="0"/><stop offset=".45" stop-color="#c7b3ff" stop-opacity=".6"/><stop offset=".55" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".7" stop-color="#ff7ac6" stop-opacity=".45"/><stop offset=".9" stop-color="#ff7ac6" stop-opacity="0"/></linearGradient></defs>
      <circle cx="50" cy="50" r="47" fill="url(#${a})" stroke="${INK}" stroke-width="2.5"/><circle cx="50" cy="50" r="46" fill="url(#${b})"/><circle cx="50" cy="50" r="46" fill="url(#${c})"/>
      <circle cx="50" cy="50" r="17" fill="#eef0f6" stroke="#b9bdcc" stroke-width="1.5"/><circle cx="50" cy="50" r="7.5" fill="#fbf6ff" stroke="${INK}" stroke-width="2.5"/></svg>`;
    }
    case 'heart': {
      const g = id('hg');
      return `<svg viewBox="0 0 100 92" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc4e6"/><stop offset=".5" stop-color="#ff6fbf"/><stop offset="1" stop-color="#ff3fa4"/></linearGradient></defs>
      <path d="M50 88C20 68 4 50 4 30 4 14 16 4 30 4c10 0 17 6 20 14 3-8 10-14 20-14 14 0 26 10 26 26 0 20-16 38-46 58Z" fill="url(#${g})" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="27" cy="25" rx="10" ry="6" fill="#fff" opacity=".85" transform="rotate(-30 27 25)"/><circle cx="40" cy="16" r="3" fill="#fff"/></svg>`;
    }
    case 'phone': {
      const g = id('ph');
      return `<svg viewBox="0 0 100 150" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9fd4"/><stop offset=".35" stop-color="#ffd1ec"/><stop offset=".6" stop-color="#ff8fd0"/><stop offset="1" stop-color="#ff6fbf"/></linearGradient></defs>
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <rect x="22" y="4" width="56" height="64" rx="14" fill="url(#${g})"/><rect x="30" y="14" width="40" height="36" rx="4" fill="#dff1ff"/>
      <rect x="28" y="66" width="44" height="8" rx="3" fill="#ffd1ec"/>
      <rect x="18" y="72" width="64" height="74" rx="14" fill="url(#${g})"/></g>
      <text x="50" y="30" text-anchor="middle" font-family="monospace" font-size="8" font-weight="700" fill="${INK}">1 msg</text>
      <text x="50" y="42" text-anchor="middle" font-family="monospace" font-size="10" fill="#ff3fa4">&lt;3</text>
      <rect x="40" y="80" width="20" height="10" rx="5" fill="#fff" stroke="${INK}" stroke-width="2"/>
      <g fill="#fff" stroke="${INK}" stroke-width="1.6">${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${28 + c * 16}" y="${96 + r * 12}" width="12" height="8" rx="3"/>`).join('')).join('')}</g>
      <path d="M26 10c6-3 12-4 18-4" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
    }
    case 'lips':
      return `<svg viewBox="0 0 100 80" aria-hidden="true"><g fill="#ff3fa4" opacity=".88">
      <path d="M8 40C24 18 40 20 50 29c10-9 26-11 42 11-16 5-30 5-42 3-12 2-26 2-42-3Z"/><path d="M8 43c16 5 30 5 42 3 12 2 26 2 42-3C80 66 62 76 50 76S20 66 8 43Z"/></g>
      <g stroke="#fff" stroke-width="1.4" opacity=".55" fill="none" stroke-linecap="round"><path d="M30 30v8M40 28v10M60 28v10M70 30v8M26 52l3 10M38 54v14M50 52v17M62 54v14M74 52l-3 10"/></g></svg>`;
    case 'envelope':
      return `<svg viewBox="0 0 100 74" aria-hidden="true"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="4" y="6" width="92" height="64" rx="6" fill="#ffe0f2"/><path d="M6 10 50 44 94 10" fill="#fff"/></g>
      <path d="M50 52c-7-5-12-9-12-14 0-4 3-6 6-6 3 0 5 2 6 4 1-2 3-4 6-4 3 0 6 2 6 6 0 5-5 9-12 14Z" fill="#ff3fa4" stroke="${INK}" stroke-width="2.4"/></svg>`;
    case 'tamagotchi': {
      const g = id('tm');
      return `<svg viewBox="0 0 100 124" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e4d6ff"/><stop offset="1" stop-color="#b39cf5"/></radialGradient></defs>
      <circle cx="50" cy="12" r="9" fill="none" stroke="#b9bdcc" stroke-width="4"/>
      <ellipse cx="50" cy="72" rx="42" ry="48" fill="url(#${g})" stroke="${INK}" stroke-width="3.5"/>
      <rect x="27" y="46" width="46" height="38" rx="8" fill="#d9f2cf" stroke="${INK}" stroke-width="3"/>
      <g fill="${INK}"><rect x="44" y="56" width="12" height="3"/><rect x="41" y="59" width="18" height="10"/><rect x="41" y="69" width="4" height="4"/><rect x="55" y="69" width="4" height="4"/></g>
      <rect x="44" y="61" width="3" height="3" fill="#d9f2cf"/><rect x="53" y="61" width="3" height="3" fill="#d9f2cf"/><rect x="47" y="65" width="6" height="2" fill="#ff7ac6"/>
      <g fill="#ff7ac6" stroke="${INK}" stroke-width="2.4"><circle cx="34" cy="98" r="5"/><circle cx="50" cy="103" r="5"/><circle cx="66" cy="98" r="5"/></g></svg>`;
    }
    case 'cursor':
      return `<svg viewBox="0 0 24 36" aria-hidden="true"><path d="M2 2v26l7-6 5 11 5-2-5-11h9Z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
    case 'smiley':
      return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="#fff08a" stroke="${INK}" stroke-width="4"/><ellipse cx="36" cy="40" rx="5" ry="9" fill="${INK}"/><ellipse cx="64" cy="40" rx="5" ry="9" fill="${INK}"/><path d="M28 60c10 16 34 16 44 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="26" cy="58" r="5" fill="#ff9fd4" opacity=".7"/><circle cx="74" cy="58" r="5" fill="#ff9fd4" opacity=".7"/></svg>`;
    case 'flower':
      return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#a8daff" stroke="${INK}" stroke-width="3">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="50" cy="26" rx="15" ry="22" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="13" fill="#fff08a" stroke="${INK}" stroke-width="3"/></svg>`;
  }
}
