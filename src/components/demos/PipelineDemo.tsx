import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

// Mêmes données fictives que dans la vidéo : 75 commandes, 10 clients.
const regions = ['Nord', 'Sud', 'Est', 'Ouest'];
const orders = Array.from({ length: 75 }, (_, i) => {
  const c = (i * 7) % 10;
  return { enterprise: c % 2 === 0, delivered: i % 3 === 0, region: c === 9 ? 'Autres' : regions[(c >> 1) % 4] };
});

export default function PipelineDemo() {
  const [pages, setPages] = useState(3);
  const [size, setSize] = useState(5);
  const run = useRun(5);
  const read = orders.slice(0, pages * 25);
  const enterprise = read.filter((o) => o.enterprise);
  const sent = enterprise.filter((o) => !o.delivered).length;
  const standard = read.filter((o) => !o.enterprise);
  const batches = Math.ceil(sent / size);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <fieldset disabled={run.running}>
          <legend className="mb-2 font-medium">Pages lues sur l'API</legend>
          <div className="flex gap-2">
            {[1, 2, 3].map((n) => <button key={n} aria-pressed={pages === n} onClick={() => { setPages(n); run.reset(); }} className="btn btn-ghost btn-sm">{n}</button>)}
          </div>
        </fieldset>
        <label className="font-medium">
          Taille d'un lot : {size}
          <input type="range" min="1" max="10" value={size} disabled={run.running} onChange={(e) => { setSize(Number(e.target.value)); run.reset(); }} className="mt-2 block h-9 w-56" />
        </label>
        <RunButton running={run.running} done={run.done} onClick={run.start} />
      </div>
      <Track nodes={[{ name: 'Lecture', detail: `${pages} page${pages > 1 ? 's' : ''} de 25` }, { name: 'Fusion', detail: 'commande et client' }, { name: 'Tri', detail: 'type de client' }, { name: 'Envoi', detail: `lots de ${size}` }, { name: 'Régions', detail: '5 sorties' }]} step={run.step} />
      <div aria-live="polite">
        {run.done && (
          <Result title={`${read.length} commandes traitées`}>
            {pages < 3 && <p className="mb-3 font-semibold">Il manque {75 - read.length} commandes : sans pagination complète, les totaux sont faux.</p>}
            <ul className="space-y-1 tabular-nums">
              <li>Enterprise à livrer : {sent}, envoyées en {batches} lot{batches > 1 ? 's' : ''}.</li>
              <li>Enterprise déjà livrées : {enterprise.length - sent}, écartées.</li>
              <li>Standard : {standard.length}. {[...regions, 'Autres'].map((r) => `${r} ${standard.filter((o) => o.region === r).length}`).join(', ')}.</li>
            </ul>
          </Result>
        )}
      </div>
    </div>
  );
}
