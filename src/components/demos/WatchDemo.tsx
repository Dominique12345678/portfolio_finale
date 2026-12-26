import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

const topics = ['Énergie solaire', "Appels d'offres", 'Financement', 'Concurrence'];
const signals = [
  { title: "Appel d'offres : 40 lampadaires solaires pour une commune", source: 'Marchés publics', tags: ['Énergie solaire', "Appels d'offres"], days: 1 },
  { title: 'Nouveau fonds pour les projets solaires ruraux', source: 'Actualités', tags: ['Énergie solaire', 'Financement'], days: 2 },
  { title: 'Un concurrent ouvre une agence à Kara', source: 'Actualités', tags: ['Concurrence'], days: 3 },
  { title: 'Baisse du prix des onduleurs chez un installateur voisin', source: 'E-mails', tags: ['Concurrence', 'Énergie solaire'], days: 1 },
  { title: "Consultation pour l'audit énergétique d'un lycée", source: 'Marchés publics', tags: ["Appels d'offres"], days: 4 },
  { title: 'Subvention pour la modernisation des PME', source: 'E-mails', tags: ['Financement'], days: 6 },
  { title: 'Festival de musique à Lomé ce week-end', source: 'Actualités', tags: [], days: 1 },
];
const nodes = [
  { name: 'Planificateur', detail: 'tous les jours à 7h' },
  { name: 'Collecte', detail: `${signals.length} signaux` },
  { name: 'Agent IA', detail: 'note la pertinence' },
  { name: 'Mémoire', detail: 'écarte les doublons' },
  { name: 'Telegram', detail: 'envoie le rapport' },
];

export default function WatchDemo() {
  const [chosen, setChosen] = useState(['Énergie solaire', "Appels d'offres"]);
  const [min, setMin] = useState(50);
  const [seen, setSeen] = useState<string[]>([]);
  const [report, setReport] = useState<{ title: string; source: string; score: number }[]>([]);
  const run = useRun(nodes.length);

  const scored = signals
    .map((s) => {
      const hits = s.tags.filter((t) => chosen.includes(t)).length;
      return { ...s, score: hits ? Math.min(100, 30 + hits * 30 + Math.max(0, 5 - s.days) * 3) : 0 };
    })
    .sort((a, b) => b.score - a.score);
  const start = () => {
    const fresh = scored.filter((s) => s.score >= min && !seen.includes(s.title));
    setReport(fresh);
    setSeen((old) => [...old, ...fresh.map((s) => s.title)]);
    run.start();
  };
  const update = (fn: () => void) => { fn(); run.reset(); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <fieldset disabled={run.running}>
          <legend className="mb-2 font-medium">Sujets suivis</legend>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <button key={t} aria-pressed={chosen.includes(t)} onClick={() => update(() => setChosen((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t])))} className="btn btn-ghost btn-sm">{t}</button>
            ))}
          </div>
        </fieldset>
        <label className="font-medium">
          Pertinence minimale : {min}
          <input type="range" min="0" max="100" step="5" value={min} disabled={run.running} onChange={(e) => update(() => setMin(Number(e.target.value)))} className="mt-2 block h-9 w-56" />
        </label>
        <RunButton {...run} onClick={start} disabled={!chosen.length} />
      </div>
      <Track nodes={nodes} step={run.step} />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel p-5">
          <h3 className="text-lg font-semibold">Signaux collectés</h3>
          <ul className="mt-2 divide-y divide-line">
            {(run.step > 2 ? scored : signals.map((s) => ({ ...s, score: 0 }))).map((s) => (
              <li key={s.title} className={`flex items-center justify-between gap-4 py-2 ${run.step > 2 && s.score < min ? 'text-muted' : ''}`}>
                <span className="leading-snug">{s.title}<span className="block text-sm text-muted">{s.source}, il y a {s.days} j</span></span>
                <span className="w-10 shrink-0 text-right font-semibold tabular-nums">{run.step > 2 ? s.score : ''}</span>
              </li>
            ))}
          </ul>
        </div>
        <div aria-live="polite">
          {run.done && (
            <Result title="Rapport Telegram">
              {report.length ? (
                <>
                  <p>{report.length} opportunité{report.length > 1 ? 's' : ''} à regarder ce matin :</p>
                  <ol className="mt-2 list-decimal space-y-2 pl-5">{report.map((r) => <li key={r.title}>{r.title} <span className="text-muted">({r.source})</span></li>)}</ol>
                  <p className="mt-3 text-sm text-muted">Relancez : la mémoire écartera ces signaux.</p>
                </>
              ) : (
                <p>Rien de nouveau.{seen.length > 0 && ' Les signaux déjà envoyés ne sont pas répétés.'} {seen.length > 0 && <button className="link" onClick={() => update(() => setSeen([]))}>Vider la mémoire</button>}</p>
              )}
            </Result>
          )}
        </div>
      </div>
    </div>
  );
}
