import { cells, costs, previous, regions, running, sum, targets, year } from './powerbiData';

const W = 320;
const H = 160;
const line = (v: number[], max: number) => v.map((n, i) => `${i ? 'L' : 'M'}${20 + (i * (W - 40)) / (v.length - 1)} ${H - 24 - (n / max) * (H - 50)}`).join('');

/** Vignette tracée avec les données de la démo correspondante. */
export default function PowerBiCover({ id }: { id: string }) {
  const lines =
    id === 'pbi1' ? [running(previous), running(year)]
    : id === 'pbi2' ? [previous, year]
    : id === 'pbi3' ? [year, year.map((n, i) => n * (1 + i * 0.05))]
    : null;
  const totals = regions.map((r) => sum(cells[r]));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="aspect-[2/1] w-full bg-sunken" fill="none">
      {lines?.map((v, i) => (
        <path key={i} d={line(v, Math.max(...lines.flat()))} stroke={`var(--series-${i ? 1 : 2})`} strokeWidth={i ? 4 : 2.5} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {id === 'pbi4' && totals.map((t, i) => (
        <rect key={i} x="20" y={22 + i * 31} width={(t / totals[0]) * (W - 40)} height="20" rx="3" fill={i ? 'var(--series-1)' : 'var(--series-2)'} />
      ))}
      {id === 'pbi5' && year.map((n, i) => (
        <g key={i}>
          <rect x={20 + i * 23.6} y={H - 24 - n * 1.75} width="17" height={n * 1.75} rx="3" fill="var(--series-1)" />
          <path d={`M${18 + i * 23.6} ${H - 24 - targets[i] * 1.75}h21`} stroke="var(--ink)" strokeWidth="2" />
          <rect x={20 + i * 23.6} y={H - 24 - costs[i] * 0.6} width="17" height={costs[i] * 0.6} fill="var(--series-2)" />
        </g>
      ))}
    </svg>
  );
}
