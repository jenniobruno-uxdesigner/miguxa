import { atom } from 'nanostores';

/**
 * Chiptune original sintetizado com Web Audio.
 * Cada faixa tem padrões de 16 passos por compasso. Tokens:
 * nota ("C5", "F#4"), "-" silêncio. Bateria: k (bumbo), s (caixa), h (chimbal), "-".
 */
type Track = {
  title: string;
  file: string;
  bpm: number;
  lead: string[];
  bass: string[];
  drums: string[];
  loops: number;
  wave?: OscillatorType;
};

export const tracks: Track[] = [
  {
    title: 'miguxa · discada do amor',
    file: 'discada_do_amor.mid',
    bpm: 126,
    loops: 4,
    lead: [
      'E5 - G5 - A5 - G5 E5 - - C5 - D5 - E5 -',
      'D5 - C5 - A4 - C5 - D5 - - - - - E5 -',
      'E5 - G5 - A5 - C6 A5 - - G5 - E5 - G5 -',
      'A5 - G5 - E5 - D5 - C5 - - - - - - -',
    ],
    bass: [
      'C3 - - C3 - - C4 - C3 - - C3 - - G2 -',
      'A2 - - A2 - - A3 - A2 - - A2 - - E2 -',
      'F2 - - F2 - - F3 - F2 - - F2 - - C3 -',
      'G2 - - G2 - - G3 - G2 - G2 - B2 - D3 -',
    ],
    drums: ['k - h - s - h - k k h - s - h h'],
  },
  {
    title: 'miguxa · scrap pra vc',
    file: 'scrap_pra_vc.wma',
    bpm: 108,
    loops: 4,
    wave: 'triangle',
    lead: [
      'A5 - - E5 - - C#6 - B5 - A5 - - - E5 -',
      'F#5 - - A5 - - B5 - A5 - - - - - - -',
      'A5 - - E5 - - C#6 - E6 - C#6 - B5 - A5 -',
      'B5 - - - G#5 - - - A5 - - - - - - -',
    ],
    bass: [
      'A2 - - - A3 - - - A2 - - - E3 - - -',
      'F#2 - - - F#3 - - - F#2 - - - C#3 - - -',
      'D2 - - - D3 - - - D2 - - - A2 - - -',
      'E2 - - - E3 - - - E2 - E2 - G#2 - B2 -',
    ],
    drums: ['k - - h s - h - k - k h s - h -'],
  },
  {
    title: 'miguxa · fotolog de domingo',
    file: 'fotolog_de_domingo.mp3',
    bpm: 92,
    loops: 3,
    lead: [
      'D5 - F5 - A5 - - - G5 - F5 - E5 - - -',
      'C5 - E5 - G5 - - - F5 - E5 - D5 - - -',
      'A#4 - D5 - F5 - - - E5 - D5 - C#5 - E5 -',
      'D5 - - - A4 - - - D5 - - - - - - -',
    ],
    bass: [
      'D2 - D3 - D2 - D3 - D2 - D3 - D2 - D3 -',
      'C2 - C3 - C2 - C3 - C2 - C3 - C2 - C3 -',
      'A#1 - A#2 - A#1 - A#2 - A1 - A2 - A1 - A2 -',
      'D2 - D3 - D2 - D3 - D2 - - - - - - -',
    ],
    drums: ['k - h - s - h - k - h k s - h -'],
  },
  {
    title: 'miguxa · axé na laje',
    file: 'axe_na_laje.mid',
    bpm: 138,
    loops: 4,
    lead: [
      'G5 - G5 A5 - B5 - G5 - E5 - D5 - E5 G5 -',
      'A5 - A5 B5 - C6 - A5 - G5 - E5 - - - -',
      'G5 - G5 A5 - B5 - D6 - B5 - A5 - G5 E5 -',
      'D5 - E5 - G5 - A5 - G5 - - - - - - -',
    ],
    bass: [
      'G2 - - G2 - - G3 - - G2 - - D3 - - -',
      'C3 - - C3 - - C4 - - C3 - - G2 - - -',
      'E2 - - E2 - - E3 - - E2 - - B2 - - -',
      'D2 - - D2 - - D3 - - D2 - F#2 - A2 - -',
    ],
    drums: ['k - h k s - h - k h - k s - h h'],
  },
];

export const $player = atom({ playing: false, index: 0, elapsed: 0, volume: 0.55 });

const NOTE: Record<string, number> = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const freq = (tok: string) => {
  const m = /^([A-G]#?)(\d)$/.exec(tok);
  if (!m) return 0;
  const midi = (Number(m[2]) + 1) * 12 + NOTE[m[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
};
const split = (bars: string[]) => bars.map((b) => b.trim().split(/\s+/));

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let analyser: AnalyserNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let timer: number | null = null;
let step = 0;
let nextTime = 0;
let startedAt = 0;
let pausedElapsed = 0;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = $player.get().volume * 0.5;
  analyser = ctx.createAnalyser();
  analyser.fftSize = 128;
  analyser.smoothingTimeConstant = 0.72;
  master.connect(analyser).connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

export const getAnalyser = () => analyser;

function tone(t: number, f: number, dur: number, type: OscillatorType, vol: number) {
  if (!ctx || !master || !f) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function drum(t: number, kind: string) {
  if (!ctx || !master || !noiseBuf) return;
  if (kind === 'k') {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.7, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.18);
    return;
  }
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  if (kind === 's') {
    f.type = 'bandpass';
    f.frequency.value = 1800;
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
  } else {
    f.type = 'highpass';
    f.frequency.value = 7000;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
  }
  src.connect(f).connect(g).connect(master);
  src.start(t);
  src.stop(t + 0.14);
}

function schedule() {
  if (!ctx) return;
  const st = $player.get();
  const tr = tracks[st.index];
  const lead = split(tr.lead);
  const bass = split(tr.bass);
  const drums = split(tr.drums);
  const stepDur = 60 / tr.bpm / 4;
  const barsTotal = lead.length * tr.loops;
  while (nextTime < ctx.currentTime + 0.12) {
    const bar = Math.floor(step / 16);
    if (bar >= barsTotal) {
      next(true);
      return;
    }
    const s = step % 16;
    const L = lead[bar % lead.length][s];
    const B = bass[bar % bass.length][s];
    const D = drums[bar % drums.length][s];
    if (L && L !== '-') tone(nextTime, freq(L), stepDur * 1.8, tr.wave ?? 'square', 0.16);
    if (B && B !== '-') tone(nextTime, freq(B), stepDur * 1.6, 'triangle', 0.34);
    if (D && D !== '-') drum(nextTime, D);
    nextTime += stepDur;
    step++;
  }
  $player.set({ ...st, elapsed: pausedElapsed + (ctx.currentTime - startedAt) });
}

export function trackLength(i: number) {
  const tr = tracks[i];
  return (tr.lead.length * tr.loops * 16 * 60) / tr.bpm / 4;
}

export async function play(index = $player.get().index) {
  const c = ensure();
  if (c.state === 'suspended') await c.resume();
  const st = $player.get();
  if (index !== st.index) {
    step = 0;
    pausedElapsed = 0;
  }
  nextTime = c.currentTime + 0.05;
  startedAt = c.currentTime;
  if (timer) clearInterval(timer);
  timer = window.setInterval(schedule, 25);
  $player.set({ ...st, index, playing: true });
}

export function pause() {
  if (timer) clearInterval(timer);
  timer = null;
  if (ctx) pausedElapsed += ctx.currentTime - startedAt;
  $player.set({ ...$player.get(), playing: false });
}

export function stop() {
  pause();
  step = 0;
  pausedElapsed = 0;
  $player.set({ ...$player.get(), elapsed: 0 });
}

export function next(auto = false) {
  const st = $player.get();
  const i = (st.index + 1) % tracks.length;
  step = 0;
  pausedElapsed = 0;
  if (st.playing || auto) play(i);
  else $player.set({ ...st, index: i, elapsed: 0 });
}

export function prev() {
  const st = $player.get();
  const i = (st.index - 1 + tracks.length) % tracks.length;
  step = 0;
  pausedElapsed = 0;
  if (st.playing) play(i);
  else $player.set({ ...st, index: i, elapsed: 0 });
}

export function toggle() {
  $player.get().playing ? pause() : play();
}

export function setVolume(v: number) {
  $player.set({ ...$player.get(), volume: v });
  if (master && ctx) master.gain.setTargetAtTime(v * 0.5, ctx.currentTime, 0.02);
}

export const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(1, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
