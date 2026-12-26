import { useState } from 'react';
import { Mic, Send } from 'lucide-react';
import { Result, Track, useRun } from './workflow';

const mails = [
  { from: 'Essi Lawson', subject: 'Présentation client de jeudi', full: "Bonjour, le client souhaite avancer la présentation de jeudi à mercredi 10h. La salle est libre. Il me faut votre accord avant ce soir pour envoyer l'invitation.", summary: 'Le client veut avancer la présentation à mercredi 10h. Accord attendu ce soir.', voice: "ok pour mercredi dix heures, tu peux envoyer l'invitation" },
  { from: 'Kodjo Amouzou', subject: 'Renouvellement du contrat', full: "Bonjour, le contrat de maintenance arrive à échéance le 31. Le fournisseur propose les mêmes conditions pour un an. Souhaitez-vous renouveler ou comparer d'autres offres ?", summary: 'Contrat de maintenance à renouveler avant le 31, mêmes conditions. Renouveler ou comparer ?', voice: "demande-lui deux autres offres avant de décider" },
];
const nodes = [
  { name: 'Telegram', detail: 'reçoit votre réponse' },
  { name: 'Whisper', detail: "transcrit l'audio" },
  { name: 'GPT', detail: "rédige l'e-mail" },
  { name: 'Outlook', detail: 'envoie la réponse' },
];

export default function TelegramDemo() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [sent, setSent] = useState<{ text: string; voice: boolean } | null>(null);
  const mail = mails[index];
  const track = sent && !sent.voice ? nodes.filter((n) => n.name !== 'Whisper') : nodes;
  const run = useRun(track.length);

  const send = (t: string, voice: boolean) => { setSent({ text: t, voice }); setText(''); run.start(); };
  const choose = (i: number) => { setIndex(i); setSent(null); run.reset(); };
  const clean = sent ? sent.text.trim().replace(/[.!]*$/, '') : '';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="E-mail reçu">
        {mails.map((m, i) => <button key={m.subject} aria-pressed={i === index} disabled={run.running} onClick={() => choose(i)} className="btn btn-ghost btn-sm">{m.subject}</button>)}
      </div>
      <Track nodes={track} step={run.step} />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="panel flex min-h-96 flex-col overflow-hidden">
          <h3 className="border-b border-line px-4 py-3 font-semibold" style={{ fontFamily: 'inherit' }}>Telegram : assistant mail</h3>
          <div className="flex-1 space-y-3 bg-sunken p-4" aria-live="polite">
            <div className="max-w-[85%] rounded-xl bg-surface px-4 py-3">
              <p className="font-semibold">{mail.from}</p>
              <p>{mail.summary}</p>
            </div>
            {sent && (
              <div className="pop ml-auto w-fit max-w-[85%] rounded-xl bg-petrol px-4 py-3 text-white">
                {sent.voice && <p className="flex items-center gap-2 font-medium"><Mic size={16} /> Message vocal</p>}
                {(!sent.voice || run.step > 1) && <p>{sent.text}</p>}
              </div>
            )}
            {run.done && <p className="pop w-fit rounded-xl bg-surface px-4 py-3">Réponse envoyée à {mail.from}.</p>}
          </div>
          <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text, false); }}>
            <input className="field min-w-0 flex-1" aria-label="Votre réponse" placeholder="Votre réponse" value={text} disabled={run.running} onChange={(e) => setText(e.target.value)} />
            {text.trim()
              ? <button aria-label="Envoyer" className="btn btn-primary w-11 px-0"><Send size={18} /></button>
              : <button type="button" disabled={run.running} onClick={() => send(mail.voice, true)} className="btn btn-primary"><Mic size={18} /> Vocal d'exemple</button>}
          </form>
        </div>
        <div className="space-y-4">
          <div className="panel p-5">
            <h3 className="text-lg font-semibold">E-mail d'origine dans Outlook</h3>
            <p className="mt-2 leading-relaxed text-muted">{mail.full}</p>
          </div>
          {run.done && (
            <Result title="Réponse rédigée dans Outlook">
              <p className="text-muted">Objet : RE: {mail.subject}</p>
              <p className="mt-3 whitespace-pre-line">{`Bonjour ${mail.from.split(' ')[0]},\n\n${clean[0].toUpperCase()}${clean.slice(1)}.\n\nCordialement,\nYao Dominique`}</p>
            </Result>
          )}
        </div>
      </div>
    </div>
  );
}
