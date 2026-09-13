import { useRef, useState } from 'preact/hooks';

export type Year = { year: string; br: string; world: string; pieces: { slug: string; name: string }[] };

export default function Timeline({ years }: { years: Year[] }) {
  const [i, setI] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const y = years[i];
  const go = (n: number) => { const k = (n + years.length) % years.length; setI(k); tabs.current[k]?.focus(); };
  return (
    <div class="tl">
      <div class="tl__rail" role="tablist" aria-label="anos">
        {years.map((yr, k) => (
          <button
            type="button"
            role="tab"
            key={yr.year}
            ref={(el) => { tabs.current[k] = el; }}
            id={`ano-${yr.year}`}
            aria-selected={k === i}
            aria-controls="tl-panel"
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
            onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}
          >
            <span class="tl__dot" aria-hidden="true" />
            {yr.year}
          </button>
        ))}
      </div>
      <div id="tl-panel" role="tabpanel" aria-labelledby={`ano-${y.year}`} class="tl__panel" key={y.year}>
        <p class="tl__year" aria-hidden="true">{y.year}</p>
        <div class="tl__cols">
          <div class="tl__card tl__card--br">
            <p class="tl__where">no Brasil</p>
            <p>{y.br}</p>
          </div>
          <div class="tl__card tl__card--world">
            <p class="tl__where">no mundo</p>
            <p>{y.world}</p>
          </div>
        </div>
        {y.pieces.length > 0 && (
          <p class="tl__shop">
            na loja:{' '}
            {y.pieces.map((p, k) => (
              <>
                {k > 0 && ' · '}
                <a class="link" href={`/produto/${p.slug}`}>{p.name}</a>
              </>
            ))}
          </p>
        )}
        <div class="tl__nav">
          <button type="button" class="xbtn" onClick={() => setI((i - 1 + years.length) % years.length)}>◀ ano anterior</button>
          <button type="button" class="xbtn" onClick={() => setI((i + 1) % years.length)}>próximo ano ▶</button>
        </div>
      </div>
    </div>
  );
}
