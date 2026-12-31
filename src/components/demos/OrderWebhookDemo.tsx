import { useState } from 'react';
import { Result, RunButton, Track, useRun } from './workflow';

interface Order { id: string; client: string; total: string }
type Outcome = 'ok' | 'doublon' | 'erreur';
const cases: { label: string; order: Order }[] = [
  { label: 'Commande complète', order: { id: 'CMD-2060', client: 'C101', total: '249.90' } },
  { label: 'Sans montant', order: { id: 'CMD-2061', client: 'C101', total: '' } },
  { label: 'Autre commande', order: { id: 'CMD-2062', client: 'C104', total: '80' } },
];

export default function OrderWebhookDemo() {
  const [order, setOrder] = useState(cases[0].order);
  const [table, setTable] = useState<Order[]>([]);
  const [res, setRes] = useState<{ order: Order; out: Outcome }>();
  const run = useRun(4);
  const set = (k: keyof Order, v: string) => { setOrder((o) => ({ ...o, [k]: v })); run.reset(); };
  const send = () => {
    const o = { id: order.id.trim(), client: order.client.trim(), total: order.total.trim().replace(',', '.') };
    const valid = o.id && o.client && o.total && !Number.isNaN(Number(o.total));
    const out: Outcome = !valid ? 'erreur' : table.some((t) => t.id === o.id) ? 'doublon' : 'ok';
    if (out === 'ok') setTable((t) => [...t, o]);
    setRes({ order: o, out });
    run.start();
  };
  const input = 'mt-1 block h-11 w-full rounded-lg border-2 border-line bg-surface px-3';
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {cases.map((c) => <button key={c.label} disabled={run.running} onClick={() => { setOrder(c.order); run.reset(); }} className="btn btn-ghost btn-sm">{c.label}</button>)}
      </div>
      <form className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); if (!run.running) send(); }}>
        <label className="font-medium">Numéro<input className={input} value={order.id} maxLength={20} onChange={(e) => set('id', e.target.value)} /></label>
        <label className="font-medium">Client<input className={input} value={order.client} maxLength={20} onChange={(e) => set('client', e.target.value)} /></label>
        <label className="font-medium">Montant en €<input className={input} value={order.total} maxLength={12} inputMode="decimal" onChange={(e) => set('total', e.target.value)} /></label>
        <RunButton running={run.running} done={false} label="Envoyer" onClick={() => undefined} />
      </form>
      <Track nodes={[{ name: 'Webhook', detail: 'reçoit la commande' }, { name: 'Validation', detail: '3 champs exigés' }, { name: 'Sous-workflow', detail: 'cherche un doublon' }, { name: 'Réponse', detail: 'code et message' }]} step={run.step} />
      <div className="grid gap-5 lg:grid-cols-2" aria-live="polite">
        {run.done && res && (
          <Result title={res.out === 'erreur' ? 'Refusée : code 400' : res.out === 'doublon' ? 'Ignorée : déjà reçue' : 'Acceptée : code 200'}>
            <p>{res.out === 'erreur' ? 'Numéro, client et montant sont obligatoires.' : res.out === 'doublon' ? `${res.order.id} existe déjà. Rien n'est traité une seconde fois.` : `${res.order.id} est enregistrée, puis traitée. Renvoyez-la pour voir le contrôle des doublons.`}</p>
          </Result>
        )}
        {table.length > 0 && !run.running && (
          <div className="panel p-5">
            <h3 className="text-lg font-semibold">Table des commandes</h3>
            <ul className="mt-2 divide-y divide-line">
              {table.map((t) => <li key={t.id} className="flex justify-between gap-4 py-2"><span className="break-all">{t.id}, {t.client}</span><span className="tabular-nums">{Number(t.total).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</span></li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
