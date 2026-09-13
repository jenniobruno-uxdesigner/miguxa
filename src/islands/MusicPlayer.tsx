import { useStore } from '@nanostores/preact';
import { useEffect, useRef } from 'preact/hooks';
import { $playerOpen } from '../stores/ui';
import { $player, getAnalyser, mmss, next, pause, play, prev, setVolume, stop, trackLength, tracks } from '../lib/chiptune';
import { pixel } from '../lib/art';

const I = {
  prev: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h2v8H2zM11 2v8L4 6z" fill="currentColor" /></svg>,
  play: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9L10.5 6z" fill="currentColor" /></svg>,
  pause: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2h2.5v8H2.5zM7 2h2.5v8H7z" fill="currentColor" /></svg>,
  stop: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5h7v7h-7z" fill="currentColor" /></svg>,
  next: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M8 2h2v8H8zM1 2v8l7-4z" fill="currentColor" /></svg>,
};

export default function MusicPlayer() {
  const open = useStore($playerOpen);
  const st = useStore($player);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!open || !canvas.current) return;
    const c = canvas.current;
    const g = c.getContext('2d')!;
    let raf = 0;
    const data = new Uint8Array(32);
    const draw = () => {
      const a = getAnalyser();
      g.clearRect(0, 0, c.width, c.height);
      const bars = 20;
      const w = c.width / bars;
      if (a && $player.get().playing) a.getByteFrequencyData(data);
      else data.fill(0);
      for (let i = 0; i < bars; i++) {
        const v = data[i + 1] / 255;
        const h = Math.max(2, Math.round((v * c.height) / 3) * 3);
        for (let y = 0; y < h; y += 3) {
          const t = y / c.height;
          g.fillStyle = t > 0.7 ? '#ff3fa4' : t > 0.4 ? '#ff9fd4' : '#9ef0d0';
          g.fillRect(i * w + 1, c.height - y - 2, w - 2, 2);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [open]);

  if (!open) return null;
  const tr = tracks[st.index];
  const len = trackLength(st.index);
  const label = `${st.index + 1}. ${tr.title} (${mmss(len)})`;

  return (
    <section class="amp win win--hard win-pop" data-drag aria-label="player de música">
      <div class="win__bar">
        <span class="win__icon" dangerouslySetInnerHTML={{ __html: pixel('music', 16) }} />
        <span class="win__title">winamp da miguxa</span>
        <span class="win__ctrls">
          <button type="button" class="win__btn win__btn--close" aria-label="fechar player (a música continua)" onClick={() => $playerOpen.set(false)}>
            <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="#2b1638" stroke-width="2" /></svg>
          </button>
        </span>
      </div>
      <div class="amp__body">
        <div class="amp__lcd">
          <div class="amp__time" aria-hidden="true">
            <span class={st.playing ? '' : 'is-blink'}>{mmss(Math.min(st.elapsed, len))}</span>
            <small>{st.playing ? '▶ tocando' : st.elapsed > 0 ? '❚❚ pausado' : '■ parado'}</small>
          </div>
          <div class="amp__info">
            <div class="amp__marquee" aria-live="polite"><span>{label} ✦ {label} ✦</span></div>
            <p class="amp__kbps">56 kbps · 22 kHz · chiptune</p>
            <canvas ref={canvas} width={180} height={42} class="amp__viz" aria-hidden="true" />
          </div>
        </div>
        <div class="progress-blocks progress-blocks--pink amp__seek" aria-hidden="true"><span style={{ width: `${Math.min(100, (st.elapsed / len) * 100)}%`, transitionDuration: '120ms' }} /></div>
        <div class="amp__ctrls">
          <button type="button" onClick={prev} aria-label="faixa anterior">{I.prev}</button>
          {st.playing
            ? <button type="button" class="is-main" onClick={pause} aria-label="pausar">{I.pause}</button>
            : <button type="button" class="is-main" onClick={() => play()} aria-label="tocar">{I.play}</button>}
          <button type="button" onClick={stop} aria-label="parar">{I.stop}</button>
          <button type="button" onClick={() => next()} aria-label="próxima faixa">{I.next}</button>
          <label class="amp__vol">
            <span class="sr-only">volume</span>
            <span aria-hidden="true">vol</span>
            <input type="range" min={0} max={1} step={0.05} value={st.volume} onInput={(e) => setVolume(Number((e.target as HTMLInputElement).value))} />
          </label>
        </div>
        <ol class="amp__list">
          {tracks.map((t, i) => (
            <li key={t.file}>
              <button type="button" aria-current={i === st.index ? 'true' : undefined} onClick={() => play(i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <span class="amp__file">{t.file}</span>
                <span>{mmss(trackLength(i))}</span>
              </button>
            </li>
          ))}
        </ol>
        <p class="amp__note">músicas originais em 8 bits, tocadas pelo próprio navegador. o som só começa quando você aperta play.</p>
      </div>
    </section>
  );
}
