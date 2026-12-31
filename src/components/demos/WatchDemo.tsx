import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

const types = ['Mission freelance', 'Emploi à distance', 'Stage', "Appel d'offres"];
interface Offer { title: string; source: string; type: string; note: number; why: string; day: number; old?: boolean }
const offers: Offer[] = [
  { title: 'Agent WhatsApp avec n8n pour une boutique', source: 'Freelancer', type: 'Mission freelance', note: 18, why: 'n8n et agent IA : le cœur du profil.', day: 1 },
  { title: 'Chatbot IA pour un site de réservation', source: 'Codeur', type: 'Mission freelance', note: 16, why: 'Chatbot en français, à distance.', day: 1 },
  { title: 'Projet n8n publié il y a 40 jours', source: 'Freelancer', type: 'Mission freelance', note: 0, why: '', day: 1, old: true },
  { title: 'Automation Specialist', source: 'Jobicy', type: 'Emploi à distance', note: 15, why: 'Ouvert au monde entier, niveau intermédiaire.', day: 1 },
  { title: 'Senior AI Engineer', source: 'Jobicy', type: 'Emploi à distance', note: 4, why: 'Réservé aux États-Unis.', day: 1 },
  { title: 'Assistant automatisation et IA à Lomé', source: 'Emploi Togo', type: 'Stage', note: 15, why: 'Sur place à Lomé, niveau adapté.', day: 1 },
  { title: 'Assistant conversationnel pour un service public', source: 'Banque mondiale', type: "Appel d'offres", note: 13, why: "Afrique de l'Ouest, dossier à préparer.", day: 1 },
  { title: 'Relances clients automatiques', source: 'Codeur', type: 'Mission freelance', note: 17, why: 'Automatisation classique, client francophone.', day: 2 },
];
const nodes = [
  { name: 'Planificateur', detail: 'tous les jours à 7 h' },
  { name: 'Collecte', detail: '8 sites' },
  { name: 'Tri', detail: 'dates et doublons' },
  { name: 'Gemini', detail: 'note sur 20' },
  { name: 'Gmail', detail: 'un seul e-mail' },
];

export default function WatchDemo() {
  const [chosen, setChosen] = useState(types);
  const [min, setMin] = useState(12);
  const [seen, setSeen] = useState<string[]>([]);
  const [day, setDay] = useState(0);
  const [mail, setMail] = useState<Offer[]>([]);
  const [skipped, setSkipped] = useState<string[]>([]);
  const run = useRun(nodes.length);

  const list = offers.filter((o) => o.day <= Math.max(1, day) && chosen.includes(o.type));
  const start = () => {
    const today = Math.min(2, day + 1);
    const found = offers.filter((o) => o.day <= today && chosen.includes(o.type));
    const fresh = found.filter((o) => !o.old && !seen.includes(o.title));
    setDay(today);
    setSkipped(seen);
    setMail(fresh.filter((o) => o.note >= min).sort((a, b) => b.note - a.note));
    setSeen((s) => [...s, ...fresh.map((o) => o.title)]);
    run.start();
  };
  const update = (fn: () => void) => { fn(); setSeen([]); setSkipped([]); setDay(0); run.reset(); };
  const status = (o: Offer) => {
    if (run.step <= 2) return { text: '', off: false };
    if (o.old) return { text: 'Trop ancienne', off: true };
    if (skipped.includes(o.title)) return { text: 'Déjà vue', off: true };
    return run.step > 3 ? { text: `${o.note}/20`, off: o.note < min } : { text: '', off: false };
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <fieldset disabled={run.running}>
          <legend className="mb-2 font-medium">Offres recherchées</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button key={t} aria-pressed={chosen.includes(t)} onClick={() => update(() => setChosen((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t])))} className="btn btn-ghost btn-sm">{t}</button>
            ))}
          </div>
        </fieldset>
        <label className="font-medium">
          Note minimale : {min}/20
          <input type="range" min="0" max="20" value={min} disabled={run.running} onChange={(e) => update(() => setMin(Number(e.target.value)))} className="mt-2 block h-9 w-56" />
        </label>
        <RunButton running={run.running} done={false} label={day ? 'Passer au lendemain' : 'Lancer la veille de 7 h'} onClick={start} disabled={!chosen.length} />
      </div>
      <Track nodes={nodes} step={run.step} />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="panel p-5">
          <h3 className="text-lg font-semibold">Annonces lues</h3>
          {list.length ? (
            <ul className="mt-2 divide-y divide-line">
              {list.map((o) => {
                const s = status(o);
                return (
                  <li key={o.title} className={`flex items-center justify-between gap-4 py-2 ${s.off ? 'text-muted' : ''}`}>
                    <span className="leading-snug">{o.title}<span className="block text-sm text-muted">{o.source}, {o.type.toLowerCase()}</span></span>
                    <span className="shrink-0 text-right text-[.9375rem] font-semibold tabular-nums">{s.text}</span>
                  </li>
                );
              })}
            </ul>
          ) : <p className="mt-2 text-muted">Choisissez au moins un type d'offre.</p>}
        </div>
        <div aria-live="polite">
          {run.done && (
            <Result title={mail.length ? `E-mail reçu : ${mail.length} offre${mail.length > 1 ? 's' : ''}` : 'E-mail reçu : rien de nouveau'}>
              {mail.length ? (
                <ul className="space-y-3">
                  {mail.map((o) => (
                    <li key={o.title}>
                      <span className="font-semibold">{o.title}</span> <span className="whitespace-nowrap font-semibold text-ok">{o.note}/20</span>
                      <span className="block text-[.9375rem] text-muted">{o.why}</span>
                    </li>
                  ))}
                </ul>
              ) : <p>Aucune nouvelle offre n'atteint la note minimale.</p>}
              <p className="mt-4 text-sm text-muted">{day === 1 ? 'Passez au lendemain : les offres déjà vues seront écartées.' : <>Les offres déjà vues ne reviennent pas. <button className="link" onClick={() => update(() => undefined)}>Recommencer</button></>}</p>
            </Result>
          )}
        </div>
      </div>
    </div>
  );
}
