import { useState } from 'react';
import { Result, RunButton, Track, plain, useRun } from './workflow';

const branches = [
  { id: 'Support', words: ['probleme', 'commande', 'livraison', 'recu', 'retard', 'reclamation', 'rembours', 'aide'], reply: "Merci de nous avoir écrit. Votre demande est transmise au support, qui revient vers vous avec une solution." },
  { id: 'Ventes', words: ['devis', 'prix', 'tarif', 'acheter', 'offre', 'partenariat', 'catalogue'], reply: "Merci de votre intérêt. Pour préparer une proposition adaptée, pouvez-vous préciser les quantités et le délai souhaités ?" },
  { id: 'Administratif', words: ['facture', 'paiement', 'contrat', 'conge', 'attestation', 'candidature', 'rh'], reply: "Votre document est bien reçu. Le service administratif le vérifie et vous confirme son traitement." },
  { id: 'Technique', words: ['bug', 'erreur', 'serveur', 'connexion', 'mot de passe', 'panne', 'api', 'site'], reply: "Merci pour ce signalement. L'équipe technique analyse l'incident. Une capture d'écran de l'erreur nous aiderait." },
];
const samples = [
  { subject: 'Commande non reçue', body: "Bonjour, ma livraison a une semaine de retard. J'ai besoin d'aide." },
  { subject: 'Demande de devis', body: 'Nous voulons équiper 20 postes. Quel est votre meilleur prix ?' },
  { subject: 'Facture de novembre', body: 'Veuillez trouver la facture à régler avant le 30.' },
  { subject: 'URGENT : erreur 500', body: 'Le site affiche une erreur depuis ce matin, la connexion est impossible.' },
];
const nodes = [
  { name: 'Gmail', detail: 'nouvel e-mail' },
  { name: 'Classificateur', detail: 'choisit la branche' },
  { name: 'Agent spécialisé', detail: 'rédige la réponse' },
  { name: 'Parseur', detail: 'structure les données' },
  { name: 'Telegram', detail: "alerte l'équipe" },
];

export default function MailSortDemo() {
  const [mail, setMail] = useState(samples[0]);
  const run = useRun(nodes.length);
  const text = plain(`${mail.subject} ${mail.body}`);
  const scored = branches.map((b) => ({ ...b, hits: b.words.filter((w) => new RegExp(`\\b${w}`).test(text)) })).sort((a, b) => b.hits.length - a.hits.length);
  const best = scored[0].hits.length ? scored[0] : null;
  const urgent = /\burgent/.test(text);
  const edit = (patch: Partial<typeof mail>) => { setMail({ ...mail, ...patch }); run.reset(); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Exemples d'e-mails">
        {samples.map((s) => <button key={s.subject} disabled={run.running} aria-pressed={mail.subject === s.subject} onClick={() => edit(s)} className="btn btn-ghost btn-sm">{s.subject}</button>)}
      </div>
      <div className="grid gap-3">
        <label className="font-medium">Objet<input className="field mt-1" disabled={run.running} value={mail.subject} onChange={(e) => edit({ subject: e.target.value })} /></label>
        <label className="font-medium">Message<textarea rows={2} className="field mt-1" disabled={run.running} value={mail.body} onChange={(e) => edit({ body: e.target.value })} /></label>
      </div>
      <RunButton {...run} onClick={run.start} label="Recevoir cet e-mail" disabled={!text.trim()} />
      <Track nodes={nodes} step={run.step} />
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-4" aria-label="Branches">
        {branches.map((b) => (
          <li key={b.id} className={`rounded-lg border-2 px-3 py-2 text-center font-semibold ${run.step > 1 && best?.id === b.id ? 'border-mango bg-mango text-[#10211f]' : 'border-line text-muted'}`}>{b.id}</li>
        ))}
      </ul>
      {run.done && (
        <div className="grid gap-4 md:grid-cols-3" aria-live="polite">
          {best ? (
            <>
              <Result title="Réponse rédigée"><p>Bonjour,</p><p className="mt-2">{best.reply}</p></Result>
              <Result title="Données extraites">
                <pre className="whitespace-pre-wrap break-words font-mono text-sm">{JSON.stringify({ branche: best.id, urgent, objet: mail.subject, indices: best.hits }, null, 2)}</pre>
              </Result>
              <Result title="Alerte Telegram"><p>{urgent && <strong>Urgent. </strong>}Nouvel e-mail pour {best.id} : « {mail.subject} ». Réponse envoyée.</p></Result>
            </>
          ) : (
            <Result title="À vérifier par une personne"><p>Aucun indice clair dans ce message. Il reste dans la boîte de réception et l'équipe est prévenue.</p></Result>
          )}
        </div>
      )}
    </div>
  );
}
