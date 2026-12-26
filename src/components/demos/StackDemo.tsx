import { useState } from 'react';
import { RunButton, Track, plain, useRun } from './workflow';

const products = [
  { id: 1, name: 'Casque Pulse X', category: 'Audio', price: 45000 },
  { id: 2, name: 'Clavier Nova 75', category: 'Périphériques', price: 38000 },
  { id: 3, name: 'Souris Orbit', category: 'Périphériques', price: 19000 },
  { id: 4, name: 'Écran Vision 27', category: 'Écrans', price: 165000 },
  { id: 5, name: 'Enceinte Pulse Mini', category: 'Audio', price: 27000 },
];
const nodes = [
  { name: 'React', detail: 'servi par Nginx, port 3000' },
  { name: 'FastAPI', detail: 'reçoit la requête, port 8000' },
  { name: 'PostgreSQL', detail: 'exécute le SQL, port 5432' },
  { name: 'FastAPI', detail: 'valide avec Pydantic' },
];
type Action = 'search' | 'invoice' | 'stats' | 'missing';
const actions: { id: Action; label: string }[] = [
  { id: 'search', label: 'Chercher un produit' },
  { id: 'invoice', label: 'Payer une commande' },
  { id: 'stats', label: "Ouvrir l'administration" },
  { id: 'missing', label: 'Demander un produit absent' },
];

export default function StackDemo() {
  const [action, setAction] = useState<Action>('search');
  const [term, setTerm] = useState('pulse');
  const [invoices, setInvoices] = useState<{ id: number; user_id: number; total_amount: number; status: string }[]>([]);
  const [response, setResponse] = useState<{ status: string; body: unknown } | null>(null);
  const run = useRun(nodes.length);

  const req = {
    search: { line: `GET /api/products?search=${encodeURIComponent(term)}`, sql: `SELECT * FROM products\nWHERE name ILIKE '%${term.replace(/'/g, "''")}%'\nORDER BY created_at DESC LIMIT 10;` },
    invoice: { line: 'POST /api/invoices\n{ "user_id": 7, "total_amount": 45000 }', sql: "INSERT INTO invoices (user_id, total_amount, status)\nVALUES (7, 45000, 'Paid');" },
    stats: { line: 'GET /api/admin/stats', sql: "SELECT count(*), sum(total_amount) FROM invoices\nWHERE status = 'Paid';" },
    missing: { line: 'GET /api/products/999', sql: 'SELECT * FROM products WHERE id = 999;' },
  }[action];

  const pick = (a: Action) => { setAction(a); run.reset(); };
  const start = () => {
    if (action === 'search') setResponse({ status: '200 OK', body: products.filter((p) => plain(p.name).includes(plain(term))) });
    if (action === 'missing') setResponse({ status: '404 Not Found', body: { detail: 'Product not found' } });
    if (action === 'invoice') {
      const inv = { id: invoices.length + 1, user_id: 7, total_amount: 45000, status: 'Paid' };
      setInvoices((i) => [...i, inv]);
      setResponse({ status: '200 OK', body: inv });
    }
    if (action === 'stats') setResponse({ status: '200 OK', body: { kpis: { sales: invoices.length, revenue: invoices.reduce((s, i) => s + i.total_amount, 0), users: 7, products: products.length } } });
    run.start();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Action">
        {actions.map((a) => <button key={a.id} aria-pressed={action === a.id} disabled={run.running} onClick={() => pick(a.id)} className="btn btn-ghost btn-sm">{a.label}</button>)}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        {action === 'search' && (
          <label className="font-medium">
            Recherche
            <input className="field mt-1 sm:w-64" value={term} disabled={run.running} onChange={(e) => { setTerm(e.target.value); run.reset(); }} />
          </label>
        )}
        <RunButton {...run} onClick={start} label="Envoyer la requête" />
        {action === 'stats' && !invoices.length && <p className="text-[.9375rem] text-muted">Payez d'abord une commande pour voir les chiffres bouger.</p>}
      </div>
      <Track nodes={nodes} step={run.step} />
      <div className="grid gap-4 lg:grid-cols-3" aria-live="polite">
        {[
          { title: 'Requête', text: req.line, at: 0 },
          { title: 'SQL équivalent', text: req.sql, at: 2 },
          { title: `Réponse${run.done && response ? ` : ${response.status}` : ''}`, text: JSON.stringify(response?.body, null, 2), at: 4 },
        ].map((b) => (
          <div key={b.at} className="panel min-h-36 p-4">
            <h3 className="font-semibold">{b.title}</h3>
            {run.step >= b.at
              ? <pre className="pop mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">{b.text}</pre>
              : <p className="mt-2 text-sm text-muted">En attente</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
