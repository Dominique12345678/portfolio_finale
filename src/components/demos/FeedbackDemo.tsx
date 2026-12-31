import { useState } from 'react';
import { Result, RunButton, Track, plain, useRun } from './workflow';

const samples = [
  'Ma facture a été payée deux fois ce mois-ci. Pouvez-vous me rembourser rapidement ?',
  "Livraison rapide et produit conforme, merci beaucoup à toute l'équipe.",
  "L'application plante dès que j'ouvre la page des rapports.",
];
const has = (t: string, w: string[]) => w.some((x) => t.includes(x));
function classify(text: string) {
  const t = plain(text);
  const topic = has(t, ['factur', 'rembours', 'pay', 'prix']) ? 'Facturation' : has(t, ['livr', 'colis', 'retard']) ? 'Livraison' : has(t, ['plante', 'bug', 'erreur', 'bloqu', 'application']) ? 'Technique' : 'Produit';
  const bad = has(t, ['deux fois', 'rembours', 'plante', 'bug', 'erreur', 'retard', 'decu', 'mauvais', 'jamais', 'bloqu', 'cass', 'pas recu']);
  const good = has(t, ['merci', 'parfait', 'super', 'excellent', 'content', 'rapide et', 'bravo']);
  const mood = bad ? 'Négatif' : good ? 'Positif' : 'Neutre';
  const urgent = bad && has(t, ['rapidement', 'urgent', 'deux fois', 'plante', 'bloqu', 'vite']);
  const reply = mood === 'Positif'
    ? 'Bonjour, merci pour votre retour. Nous le transmettons à toute l’équipe.'
    : mood === 'Négatif'
      ? `Bonjour, nous sommes désolés pour ce problème. ${{ Facturation: 'Nous vérifions votre compte', Livraison: 'Nous vérifions votre livraison', Technique: 'Notre équipe technique cherche la cause', Produit: 'Nous étudions votre retour' }[topic]} et nous revenons vers vous ${urgent ? "aujourd'hui" : 'rapidement'}.`
      : 'Bonjour, merci pour votre message. Pouvez-vous nous donner un peu plus de détails ?';
  return { mood, topic, urgency: urgent ? 'Haute' : bad ? 'Moyenne' : 'Basse', reply };
}

export default function FeedbackDemo() {
  const [text, setText] = useState(samples[0]);
  const run = useRun(4, 750);
  const r = classify(text);
  const change = (v: string) => { setText(v); run.reset(); };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {['Facture payée deux fois', 'Client satisfait', 'Application en panne'].map((l, i) => <button key={l} disabled={run.running} aria-pressed={text === samples[i]} onClick={() => change(samples[i])} className="btn btn-ghost btn-sm">{l}</button>)}
      </div>
      <label className="block font-medium">
        Avis du client
        <textarea value={text} maxLength={400} rows={3} disabled={run.running} onChange={(e) => change(e.target.value)} className="mt-1 block w-full rounded-lg border-2 border-line bg-surface p-3 font-normal" />
      </label>
      <RunButton running={run.running} done={run.done} onClick={run.start} disabled={!text.trim()} />
      <Track nodes={[{ name: 'Avis', detail: 'récupéré par API' }, { name: 'Première IA', detail: 'classe l’avis' }, { name: 'Seconde IA', detail: 'rédige la réponse' }, { name: 'Envoi', detail: 'réponse transmise' }]} step={run.step} />
      <div className="grid gap-5 lg:grid-cols-2" aria-live="polite">
        {run.step > 1 && (
          <Result title="Classement">
            <p>Ton : <strong>{r.mood}</strong></p><p>Sujet : <strong>{r.topic}</strong></p><p>Urgence : <strong>{r.urgency}</strong></p>
          </Result>
        )}
        {run.done && <Result title="Réponse proposée"><p>{r.reply}</p></Result>}
      </div>
    </div>
  );
}
