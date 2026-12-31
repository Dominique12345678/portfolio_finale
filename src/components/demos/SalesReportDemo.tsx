import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

// Mêmes données fictives que dans la vidéo : 40 ventes, 8 clients.
const regionOf = ['Europe', 'Europe', 'Afrique', 'Afrique', 'Asie', 'Europe', 'Amériques', 'Amériques'];
const names = ['Europe', 'Afrique', 'Amériques', 'Asie'];
const sales = Array.from({ length: 40 }, (_, i) => ({ id: 1000 + i, region: regionOf[i % 8], price: 40 + ((i * 37) % 160), qty: 1 + (i % 5) }))
  .map((s) => ({ ...s, total: s.price * s.qty }))
  .sort((a, b) => b.total - a.total);
const summary = names.map((r) => {
  const list = sales.filter((s) => s.region === r);
  return { region: r, count: list.length, total: list.reduce((n, s) => n + s.total, 0) };
}).sort((a, b) => b.total - a.total);
const money = (n: number) => `${n.toLocaleString('fr-FR')} $`;

export default function SalesReportDemo() {
  const [region, setRegion] = useState('Europe');
  const run = useRun(5);
  const list = sales.filter((s) => s.region === region);
  const save = () => {
    const csv = '\ufeff' + ['commande;prix;quantite;total', ...list.map((s) => [s.id, s.price, s.qty, s.total].join(';'))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `ventes-${region.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <div className="space-y-5">
      <fieldset disabled={run.running}>
        <legend className="mb-2 font-medium">Région du fichier CSV</legend>
        <div className="flex flex-wrap gap-2">
          {names.map((r) => <button key={r} aria-pressed={region === r} onClick={() => setRegion(r)} className="btn btn-ghost btn-sm">{r}</button>)}
        </div>
      </fieldset>
      <RunButton running={run.running} done={run.done} label="Lancer le rapport du lundi" onClick={run.start} />
      <Track nodes={[{ name: 'Lundi, 8 h', detail: 'départ automatique' }, { name: 'Fusion', detail: '40 ventes, 8 clients' }, { name: 'Calcul', detail: 'prix × quantité' }, { name: 'Fichier CSV', detail: region }, { name: 'Discord', detail: 'résumé par région' }]} step={run.step} />
      {run.done && (
        <div className="grid gap-5 lg:grid-cols-2" aria-live="polite">
          <Result title="Message reçu sur Discord">
            <ul className="space-y-3">
              {summary.map((s) => (
                <li key={s.region}>
                  <span className="flex justify-between gap-4"><span>{s.region}, {s.count} ventes</span><strong className="tabular-nums">{money(s.total)}</strong></span>
                  <span aria-hidden="true" className="mt-1 block h-2.5 rounded-r bg-[var(--series-1)]" style={{ width: `${(s.total / summary[0].total) * 100}%` }} />
                </li>
              ))}
            </ul>
          </Result>
          <Result title={`Fichier ${region} : ${list.length} ventes`}>
            <ul className="divide-y divide-line tabular-nums">
              {list.slice(0, 4).map((s) => <li key={s.id} className="flex justify-between py-1.5"><span>N° {s.id}, {s.qty} × {money(s.price)}</span><span>{money(s.total)}</span></li>)}
            </ul>
            <button onClick={save} className="btn btn-ghost btn-sm mt-4">Télécharger le CSV</button>
          </Result>
        </div>
      )}
    </div>
  );
}
