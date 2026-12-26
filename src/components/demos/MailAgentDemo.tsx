import { useState } from 'react';
import { Result, RunButton, Track, plain, useRun } from './workflow';

const contacts = [
  { name: 'Afi Mensah', email: 'afi.mensah@example.com' },
  { name: 'Kodjo Amouzou', email: 'kodjo.amouzou@example.com' },
  { name: 'Essi Lawson', email: 'essi.lawson@example.com' },
];
const examples = [
  'Dis à Afi que la réunion est décalée à 15h',
  'Écris à Kodjo pour lui rappeler que le devis expire vendredi',
  "Préviens Mawuli que je serai en retard",
];
const nodes = [
  { name: 'Webhook', detail: 'reçoit la consigne' },
  { name: 'Agent Gemini', detail: 'comprend la demande' },
  { name: 'Google Sheets', detail: "cherche l'adresse" },
  { name: 'Gmail', detail: "envoie l'e-mail" },
  { name: 'Réponse', detail: 'confirme' },
];

function interpret(text: string) {
  const words = plain(text).split(/[^a-z0-9]+/);
  const contact = contacts.find((c) => plain(c.name).split(' ').some((n) => words.includes(n)));
  const m = text.match(/\b(?:que |qu['’])(.+)$/i) ?? text.match(/:\s*(.+)$/);
  const body = m?.[1].trim().replace(/[.!]*$/, '');
  return { contact, body: body && body[0].toUpperCase() + body.slice(1) + '.' };
}

export default function MailAgentDemo() {
  const [text, setText] = useState(examples[0]);
  const run = useRun(nodes.length);
  const { contact, body } = interpret(text);
  const ok = contact && body;

  return (
    <div className="space-y-5">
      <label className="block font-medium">
        Votre consigne
        <input className="field mt-1" value={text} disabled={run.running} onChange={(e) => { setText(e.target.value); run.reset(); }} />
      </label>
      <div className="flex flex-wrap gap-2">
        {examples.map((e) => <button key={e} disabled={run.running} onClick={() => { setText(e); run.reset(); }} className="btn btn-ghost btn-sm whitespace-normal text-left">{e}</button>)}
      </div>
      <RunButton {...run} onClick={run.start} disabled={!text.trim()} />
      <Track nodes={ok ? nodes : nodes.filter((n) => n.name !== 'Gmail')} step={run.step} />
      <div className="grid gap-4 md:grid-cols-2" aria-live="polite">
        <div className="panel p-5">
          <h3 className="text-lg font-semibold">Feuille « Contacts »</h3>
          <ul className="mt-2 divide-y divide-line">
            {contacts.map((c) => (
              <li key={c.email} className={`flex flex-wrap justify-between gap-x-4 px-2 py-2 ${run.step > 2 && contact === c ? 'bg-mango text-[#10211f]' : ''}`}>
                <span className="font-medium">{c.name}</span><span className="text-[.9375rem]">{c.email}</span>
              </li>
            ))}
          </ul>
        </div>
        {run.done && (ok ? (
          <Result title="E-mail rédigé">
            <p className="text-muted">À : {contact.email}</p>
            <p className="mt-3 whitespace-pre-line">{`Bonjour ${contact.name.split(' ')[0]},\n\n${body}\n\nBien cordialement,\nYao Dominique`}</p>
          </Result>
        ) : (
          <Result title="L'agent n'envoie rien">
            <p>{contact ? 'Le destinataire est trouvé, mais pas le message. Ajoutez « que… » suivi de ce qu\'il faut lui dire.' : 'Ce destinataire n\'est pas dans la feuille de contacts. L\'agent demande une précision au lieu de deviner une adresse.'}</p>
          </Result>
        ))}
      </div>
    </div>
  );
}
