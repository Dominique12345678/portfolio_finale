import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export interface Series { name: string; values: number[]; color: string }
const H = 280;
const pad = { top: 16, right: 12, bottom: 30, left: 44 };
export const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

function ticks(max: number) {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
}

interface Props {
  labels: string[];
  series: Series[];
  label: string;
  kind?: 'line' | 'columns';
  /** Repère horizontal par colonne (objectif). */
  marks?: { name: string; values: number[] };
  colorAt?: (i: number) => string;
}

/** Courbes ou colonnes, avec survol, clavier et tableau de données. */
export function Chart({ labels, series, label, kind = 'line', marks, colorAt }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);

  const n = labels.length;
  const t = ticks(Math.max(...series.flatMap((s) => s.values), ...(marks?.values ?? [0])));
  const top = t[t.length - 1];
  const inner = w - pad.left - pad.right;
  const band = inner / n;
  const x = (i: number) => pad.left + (kind === 'columns' ? band * (i + 0.5) : n > 1 ? (inner * i) / (n - 1) : inner / 2);
  const y = (v: number) => H - pad.bottom - (v / top) * (H - pad.top - pad.bottom);
  const bar = Math.min(24, band * 0.62);
  const every = Math.ceil(46 / (inner / n));
  const move = (e: PointerEvent) => {
    const px = e.clientX - box.current!.getBoundingClientRect().left - pad.left;
    const i = kind === 'columns' ? Math.floor(px / band) : Math.round((px / inner) * (n - 1));
    setAt(Math.max(0, Math.min(n - 1, i)));
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    setAt((v) => Math.max(0, Math.min(n - 1, (v ?? (e.key === 'ArrowRight' ? -1 : n)) + (e.key === 'ArrowRight' ? 1 : -1))));
  };
  const i = at !== null && at < n ? at : null;

  return (
    <div>
      {(series.length > 1 || marks) && (
        <ul className="mb-2 flex flex-wrap gap-x-5 gap-y-1 text-[.9375rem]">
          {series.map((s) => (
            <li key={s.name} className="flex items-center gap-2"><span className={`w-4 rounded ${kind === 'line' ? 'h-1' : 'h-3'}`} style={{ background: s.color }} />{s.name}</li>
          ))}
          {marks && <li className="flex items-center gap-2"><span className="h-0.5 w-4 bg-ink" />{marks.name}</li>}
        </ul>
      )}
      <div ref={box} className="relative" onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
        <svg width="100%" height={H} role="img" aria-label={`${label}. Flèches gauche et droite pour lire les valeurs.`} tabIndex={0} onKeyDown={key} onBlur={() => setAt(null)} fill="none" className="block">
          {t.map((v) => (
            <g key={v}>
              <line x1={pad.left} x2={w - pad.right} y1={y(v)} y2={y(v)} stroke="var(--line)" />
              <text x={pad.left - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="var(--muted)">{fmt(v)}</text>
            </g>
          ))}
          {labels.map((l, k) => k % every === 0 && (
            <text key={l} x={x(k)} y={H - 8} textAnchor={kind === 'line' && k === 0 ? 'start' : kind === 'line' && k === n - 1 ? 'end' : 'middle'} fontSize="13" fill="var(--muted)">{l}</text>
          ))}
          {kind === 'line' && i !== null && <line x1={x(i)} x2={x(i)} y1={pad.top} y2={H - pad.bottom} stroke="var(--muted)" />}
          {kind === 'line'
            ? series.map((s) => <path key={s.name} d={s.values.map((v, k) => `${k ? 'L' : 'M'}${x(k)} ${y(v)}`).join('')} stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />)
            : series[0].values.map((v, k) => {
                const h = y(0) - y(v);
                const r = Math.min(4, h);
                return <path key={k} d={`M${x(k) - bar / 2} ${y(0)}v${-(h - r)}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}v${h - r}z`} fill={colorAt?.(k) ?? series[0].color} opacity={i === null || i === k ? 1 : 0.55} />;
              })}
          {marks?.values.map((v, k) => <line key={k} x1={x(k) - bar / 2 - 3} x2={x(k) + bar / 2 + 3} y1={y(v)} y2={y(v)} stroke="var(--ink)" strokeWidth="2" />)}
          {kind === 'line' && i !== null && series.map((s) => <circle key={s.name} cx={x(i)} cy={y(s.values[i])} r="5" fill={s.color} stroke="var(--surface)" strokeWidth="2" />)}
        </svg>
        {i !== null && (
          <div aria-live="polite" className="pointer-events-none absolute top-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm shadow-lg" style={x(i) > w / 2 ? { right: w - x(i) + 12 } : { left: x(i) + 12 }}>
            <p className="font-semibold">{labels[i]}</p>
            {series.map((s) => <p key={s.name} className="whitespace-nowrap">{s.name} : <strong>{fmt(s.values[i])}</strong></p>)}
            {marks && <p className="whitespace-nowrap">{marks.name} : <strong>{fmt(marks.values[i])}</strong></p>}
          </div>
        )}
      </div>
      <details className="mt-2 text-[.9375rem]">
        <summary className="link w-fit py-1">Voir les données</summary>
        <div className="mt-2 max-h-64 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead><tr><th className="py-1 pr-4">Période</th>{series.map((s) => <th key={s.name} className="py-1 pr-4">{s.name}</th>)}{marks && <th className="py-1">{marks.name}</th>}</tr></thead>
            <tbody>
              {labels.map((l, k) => <tr key={l} className="border-t border-line"><td className="py-1 pr-4">{l}</td>{series.map((s) => <td key={s.name} className="py-1 pr-4">{fmt(s.values[k])}</td>)}{marks && <td className="py-1">{fmt(marks.values[k])}</td>}</tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

/** Barres horizontales cliquables : un clic filtre les autres visuels. */
export function FilterBars({ title, items, active, onPick }: { title: string; items: { name: string; value: number }[]; active: string | null; onPick: (n: string | null) => void }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <div className="panel p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-3 space-y-1">
        {items.map((i) => (
          <li key={i.name}>
            <button aria-pressed={active === i.name} onClick={() => onPick(active === i.name ? null : i.name)} className={`block w-full rounded-md px-2 py-2 text-left hover:bg-sunken ${active && active !== i.name ? 'opacity-55' : ''}`}>
              <span className="flex justify-between gap-3"><span className={active === i.name ? 'font-semibold underline' : ''}>{i.name}</span><span className="tabular-nums">{fmt(i.value)} M</span></span>
              <span className="mt-1.5 block h-4 rounded-r transition-[width] duration-300" style={{ width: `${(i.value / max) * 100}%`, background: 'var(--series-1)' }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
