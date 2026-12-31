import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

interface Ask { q: string; tool: string; detail: string; a: string[]; approve?: { yes: string; no: string } }
const asks: Ask[] = [
  { q: 'Prépare mon appel avec Becker', tool: 'Skill et catalogue', detail: 'commandes du client', a: ['Dernière commande : n° 803, 8 931,00 €.', 'Total des achats : 156 070,00 €.', "À vérifier avant l'appel : les tickets ouverts du client."] },
  { q: 'Reste-t-il des RPC-110 ?', tool: 'Catalogue', detail: 'stock', a: ['Oui, 60 unités de RPC-110 en stock.'] },
  { q: 'Que dit le ticket 33 ?', tool: 'Support', detail: 'tickets', a: ['Demande de mise en service sur site.', 'Statut : en attente. Priorité : haute.'] },
  { q: 'Rembourse la commande 803', tool: 'Support', detail: 'action sensible', a: ["Cette action modifie des données. J'attends votre accord."], approve: { yes: 'Accord donné : le remboursement serait transmis au support.', no: "Refusé : rien n'a été envoyé." } },
  { q: 'Quel sera le prix du RPC-110 en 2030 ?', tool: 'Catalogue', detail: 'aucun résultat', a: ["Je ne trouve pas cette information, et je ne devine jamais un prix."] },
];

export default function RivetDemo() {
  const [i, setI] = useState(0);
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const run = useRun(3, 750);
  const ask = asks[i];
  const pick = (n: number) => { setI(n); setChoice(null); run.reset(); };
  return (
    <div className="space-y-5">
      <fieldset disabled={run.running}>
        <legend className="mb-2 font-medium">Question du commercial</legend>
        <div className="flex flex-wrap gap-2">
          {asks.map((a, n) => <button key={a.q} aria-pressed={i === n} onClick={() => pick(n)} className="btn btn-ghost btn-sm">{a.q}</button>)}
        </div>
      </fieldset>
      <RunButton running={run.running} done={run.done} label="Demander à Rivet" onClick={() => { setChoice(null); run.start(); }} />
      <Track nodes={[{ name: 'Rivet', detail: 'lit la question' }, { name: ask.tool, detail: ask.detail }, { name: ask.approve ? 'Approbation' : 'Réponse', detail: ask.approve ? 'accord humain' : 'données vérifiées' }]} step={run.step} />
      <div aria-live="polite">
        {run.done && (
          <Result title={ask.q}>
            {ask.a.map((l) => <p key={l}>{l}</p>)}
            {ask.approve && (choice
              ? <p className="mt-3 font-semibold">{ask.approve[choice]}</p>
              : <div className="mt-4 flex gap-2"><button className="btn btn-ghost btn-sm" onClick={() => setChoice('no')}>Refuser</button><button className="btn btn-primary btn-sm" onClick={() => setChoice('yes')}>Approuver</button></div>)}
          </Result>
        )}
      </div>
    </div>
  );
}
