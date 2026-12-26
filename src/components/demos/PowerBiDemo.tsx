import { useState, type ReactNode } from 'react';
import type { Project } from '../../types';
import { Chart, FilterBars, fmt } from './charts';
import { byRegion, cells, costs, months, previous, products, regions, running, sum, targets, year } from './powerbiData';

const S1 = 'var(--series-1)';
const S2 = 'var(--series-2)';
type Mode = 'Par mois' | "Cumul de l'année";
type Grain = 'Mois' | 'Trimestre' | 'Semestre';
const pct = (n: number) => `${n > 0 ? '+' : ''}${fmt(n)} %`;

function Toggle<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((o) => <button key={o} aria-pressed={value === o} onClick={() => onChange(o)} className="btn btn-ghost btn-sm">{o}</button>)}
    </div>
  );
}

const Kpis = ({ items }: { items: [string, ReactNode][] }) => (
  <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:flex-wrap">
    {items.map(([k, v]) => <div key={k}><dt className="text-[.9375rem] text-muted">{k}</dt><dd className="font-display text-2xl font-bold">{v}</dd></div>)}
  </dl>
);

const Formula = ({ title, code }: { title: string; code: string }) => (
  <div className="panel p-5">
    <h3 className="text-lg font-semibold">{title}</h3>
    <pre className="mt-2 overflow-x-auto font-mono text-sm leading-relaxed">{code}</pre>
  </div>
);

function TimeIntelligence() {
  const [mode, setMode] = useState<Mode>("Cumul de l'année");
  const cum = mode !== 'Par mois';
  return (
    <>
      <Toggle<Mode> label="Mesure" options={['Par mois', "Cumul de l'année"] as const} value={mode} onChange={setMode} />
      <Kpis items={[['Ventes de l\'année', `${sum(year)} M FCFA`], ['Année précédente', `${sum(previous)} M FCFA`], ['Évolution', pct((sum(year) / sum(previous) - 1) * 100)]]} />
      <div className="panel p-5"><Chart label={`Ventes, ${mode.toLowerCase()}, en millions de FCFA`} labels={months} series={[{ name: 'Cette année', values: cum ? running(year) : year, color: S1 }, { name: 'Année précédente', values: cum ? running(previous) : previous, color: S2 }]} /></div>
      <Formula title="La mesure DAX affichée" code={cum ? 'Ventes YTD =\nTOTALYTD ( [Ventes], Calendrier[Date] )\n\nVentes YTD N-1 =\nCALCULATE ( [Ventes YTD], SAMEPERIODLASTYEAR ( Calendrier[Date] ) )' : 'Ventes N-1 =\nCALCULATE ( [Ventes], SAMEPERIODLASTYEAR ( Calendrier[Date] ) )'} />
    </>
  );
}

function Comparison() {
  const [grain, setGrain] = useState<Grain>('Mois');
  const [a, setA] = useState('Lomé');
  const [b, setB] = useState('Kpalimé');
  const size = { Mois: 1, Trimestre: 3, Semestre: 6 }[grain];
  const roll = (v: number[]) => Array.from({ length: 12 / size }, (_, i) => sum(v.slice(i * size, (i + 1) * size)));
  const labels = grain === 'Mois' ? months : Array.from({ length: 12 / size }, (_, i) => `${grain === 'Trimestre' ? 'T' : 'S'}${i + 1}`);
  const [ta, tb] = [sum(byRegion[a]), sum(byRegion[b])];
  return (
    <>
      <div className="flex flex-wrap items-end gap-4">
        <label className="font-medium">Ville A<select className="field mt-1" value={a} onChange={(e) => setA(e.target.value)}>{regions.filter((r) => r !== b).map((r) => <option key={r}>{r}</option>)}</select></label>
        <label className="font-medium">Ville B<select className="field mt-1" value={b} onChange={(e) => setB(e.target.value)}>{regions.filter((r) => r !== a).map((r) => <option key={r}>{r}</option>)}</select></label>
        <Toggle<Grain> label="Granularité" options={['Mois', 'Trimestre', 'Semestre'] as const} value={grain} onChange={setGrain} />
      </div>
      <Kpis items={[[a, `${ta} M FCFA`], [b, `${tb} M FCFA`], [`Écart ${a} / ${b}`, pct((ta / tb - 1) * 100)]]} />
      <div className="panel p-5"><Chart label={`Ventes de ${a} et ${b} par ${grain.toLowerCase()}, en millions de FCFA`} labels={labels} series={[{ name: a, values: roll(byRegion[a]), color: S1 }, { name: b, values: roll(byRegion[b]), color: S2 }]} /></div>
    </>
  );
}

function Scenario() {
  const [growth, setGrowth] = useState(12);
  const [loss, setLoss] = useState(4);
  const base = months.map((_, i) => 40 + i);
  const net = (growth - loss) / 100;
  const next = base.map((v, i) => v * (1 + (net * (i + 1)) / 12));
  return (
    <>
      <div className="flex flex-wrap gap-8">
        <label className="font-medium">Croissance visée : {growth} %<input type="range" min="0" max="40" value={growth} onChange={(e) => setGrowth(+e.target.value)} className="mt-2 block h-9 w-60" /></label>
        <label className="font-medium">Clients perdus : {loss} %<input type="range" min="0" max="30" value={loss} onChange={(e) => setLoss(+e.target.value)} className="mt-2 block h-9 w-60" /></label>
      </div>
      <Kpis items={[['Sans changement', `${fmt(sum(base))} M FCFA`], ['Scénario', `${fmt(sum(next))} M FCFA`], ['Différence', `${sum(next) >= sum(base) ? '+' : ''}${fmt(sum(next) - sum(base))} M FCFA`]]} />
      <div className="panel p-5"><Chart label="Projection sur 12 mois, en millions de FCFA" labels={months} series={[{ name: 'Scénario', values: next, color: S1 }, { name: 'Sans changement', values: base, color: S2 }]} /></div>
      <Formula title="La mesure DAX affichée" code={'Ventes scénario =\nVAR Net = [Croissance visée] - [Clients perdus]\nVAR Mois = MAX ( Calendrier[Mois] )\nRETURN [Ventes] * ( 1 + Net * Mois / 12 )'} />
    </>
  );
}

function CrossFilter() {
  const [region, setRegion] = useState<string | null>(null);
  const [product, setProduct] = useState<string | null>(null);
  const value = (r: string | null, p: string | null) =>
    sum(regions.filter((x) => !r || x === r).flatMap((x) => cells[x].filter((_, i) => !p || products[i] === p)));
  const total = value(region, product);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Kpis items={[['Sélection', [region ?? 'Toutes les villes', product ?? 'toutes les offres'].join(', ')], ['Ventes', `${total} M FCFA`], ['Part du total', `${fmt((total / value(null, null)) * 100)} %`]]} />
        <button className="btn btn-ghost btn-sm" disabled={!region && !product} onClick={() => { setRegion(null); setProduct(null); }}>Effacer les filtres</button>
      </div>
      <p>Cliquez sur une barre : l'autre visuel se recalcule.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <FilterBars title="Ventes par ville" items={regions.map((r) => ({ name: r, value: value(r, product) }))} active={region} onPick={setRegion} />
        <FilterBars title="Ventes par offre" items={products.map((p) => ({ name: p, value: value(region, p) }))} active={product} onPick={setProduct} />
      </div>
    </>
  );
}

function Finance() {
  const [tolerance, setTolerance] = useState(5);
  const missed = year.map((v, i) => v < targets[i] * (1 - tolerance / 100));
  const count = missed.filter(Boolean).length;
  const margin = sum(year) - sum(costs);
  return (
    <>
      <Kpis items={[['Revenus', `${sum(year)} M FCFA`], ['Coûts', `${sum(costs)} M FCFA`], ['Marge', `${margin} M FCFA`], ['Taux de marge', `${fmt((margin / sum(year)) * 100)} %`]]} />
      <label className="block w-fit font-medium">Écart toléré sous l'objectif : {tolerance} %<input type="range" min="0" max="15" value={tolerance} onChange={(e) => setTolerance(+e.target.value)} className="mt-2 block h-9 w-64" /></label>
      <div className="panel p-5">
        <Chart kind="columns" label="Revenus mensuels et objectif, en millions de FCFA" labels={months} series={[{ name: 'Revenus', values: year, color: S1 }]} marks={{ name: 'Objectif', values: targets }} colorAt={(i) => (missed[i] ? 'var(--bad)' : S1)} />
        <p className={`mt-3 font-semibold ${count ? 'text-bad' : 'text-ok'}`} aria-live="polite">
          {count ? `${count} mois en alerte, en rouge : ${months.filter((_, i) => missed[i]).join(', ')}` : 'Aucun mois en alerte avec cette tolérance.'}
        </p>
      </div>
      <Formula title="La mesure DAX affichée" code={`Alerte =\nIF ( [Revenus] < [Objectif] * ( 1 - ${tolerance} / 100 ), "Rouge", "Vert" )`} />
    </>
  );
}

const views: Record<string, () => ReactNode> = { pbi1: TimeIntelligence, pbi2: Comparison, pbi3: Scenario, pbi4: CrossFilter, pbi5: Finance };

export default function PowerBiDemo({ project }: { project: Project }) {
  const View = views[project.id];
  return <div className="space-y-6"><View /></div>;
}
