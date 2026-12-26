import { useState } from 'react';
import { Armchair, BookOpen, Headphones, Laptop, Minus, Plus, Shirt, Watch } from 'lucide-react';

const products = [
  { id: 1, name: 'Casque sans fil', category: 'Électronique', price: 25000, icon: Headphones, tint: '#1a5a9e' },
  { id: 2, name: 'Ordinateur 14 pouces', category: 'Électronique', price: 320000, icon: Laptop, tint: '#33475b' },
  { id: 3, name: 'Chemise en pagne', category: 'Mode', price: 12000, icon: Shirt, tint: '#b0452c' },
  { id: 4, name: 'Montre classique', category: 'Mode', price: 18000, icon: Watch, tint: '#6b4a86' },
  { id: 5, name: 'Fauteuil en rotin', category: 'Maison', price: 45000, icon: Armchair, tint: '#7a5a1e' },
  { id: 6, name: 'Livre de cuisine', category: 'Maison', price: 7500, icon: BookOpen, tint: '#1f6b4f' },
];
const categories = ['Tout', 'Électronique', 'Mode', 'Maison'];
const states = ['En attente', 'En préparation', 'Expédié', 'Livré'];
const money = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`;
interface Order { id: number; items: { name: string; qty: number }[]; discount: number; total: number; state: number }

export default function ShopDemo() {
  const [view, setView] = useState<'client' | 'admin'>('client');
  const [category, setCategory] = useState('Tout');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [stock, setStock] = useState<Record<number, number>>({ 1: 12, 2: 4, 3: 20, 4: 6, 5: 3, 6: 15 });
  const [coupon, setCoupon] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');

  const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const valid = coupon.trim().toUpperCase() === 'DOM10';
  const discount = valid ? Math.round(subtotal * 0.1) : 0;
  const add = (id: number, n: number) => {
    setMessage('');
    setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(stock[id], (c[id] ?? 0) + n)) }));
  };
  const order = () => {
    setOrders((o) => [{ id: o.length + 1, items: lines.map(({ name, qty }) => ({ name, qty })), discount, total: subtotal - discount, state: 0 }, ...o]);
    setStock((s) => Object.fromEntries(products.map((p) => [p.id, s[p.id] - (cart[p.id] ?? 0)])));
    setCart({});
    setCoupon('');
    setMessage('Commande enregistrée. Elle apparaît dans l\'administration.');
  };

  const sold = products
    .map((p) => ({ name: p.name, qty: orders.reduce((s, o) => s + (o.items.find((i) => i.name === p.name)?.qty ?? 0), 0) }))
    .filter((p) => p.qty)
    .sort((a, b) => b.qty - a.qty);
  const shown = products.filter((p) => (category === 'Tout' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Espace">
        <button aria-pressed={view === 'client'} onClick={() => setView('client')} className="btn btn-ghost btn-sm">Boutique</button>
        <button aria-pressed={view === 'admin'} onClick={() => setView('admin')} className="btn btn-ghost btn-sm">Administration ({orders.length})</button>
      </div>

      {view === 'client' ? (
        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
              <input type="search" className="field sm:flex-1" placeholder="Rechercher un produit" aria-label="Rechercher un produit" value={query} onChange={(e) => setQuery(e.target.value)} />
              <select className="field sm:w-44" aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {shown.map(({ id, name, price, icon: Icon, tint }) => (
                <li key={id} className="panel flex flex-col overflow-hidden">
                  <div className="grid h-24 place-items-center text-white" style={{ background: tint }}><Icon size={38} strokeWidth={1.5} /></div>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="font-semibold leading-tight">{name}</p>
                    <p className="mt-1 text-[.9375rem]">{money(price)}</p>
                    <p className={`mb-3 text-sm ${stock[id] <= 3 ? 'font-semibold text-warn' : 'text-muted'}`}>{stock[id] ? `${stock[id]} en stock` : 'Épuisé'}</p>
                    <button disabled={(cart[id] ?? 0) >= stock[id]} onClick={() => add(id, 1)} className="btn btn-primary btn-sm mt-auto">Ajouter</button>
                  </div>
                </li>
              ))}
            </ul>
            {!shown.length && <p className="py-8 text-muted">Aucun produit ne correspond à cette recherche.</p>}
          </div>

          <div className="panel h-fit p-5">
            <h3 className="text-xl font-semibold">Panier</h3>
            <div aria-live="polite">
              {message && <p className="mt-3 font-medium text-ok">{message} <button className="link" onClick={() => setView('admin')}>Voir</button></p>}
              {!lines.length && !message && <p className="mt-3 text-muted">Ajoutez un produit pour commencer.</p>}
            </div>
            {lines.length > 0 && (
              <>
                <ul className="mt-3 divide-y divide-line">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-2 py-2">
                      <span className="leading-tight">{l.name}</span>
                      <span className="flex items-center gap-1">
                        <button onClick={() => add(l.id, -1)} aria-label={`Retirer un ${l.name}`} className="btn btn-ghost btn-sm w-9 px-0"><Minus size={14} /></button>
                        <span className="w-6 text-center tabular-nums">{l.qty}</span>
                        <button onClick={() => add(l.id, 1)} disabled={l.qty >= stock[l.id]} aria-label={`Ajouter un ${l.name}`} className="btn btn-ghost btn-sm w-9 px-0"><Plus size={14} /></button>
                      </span>
                    </li>
                  ))}
                </ul>
                <label className="mt-3 block font-medium">
                  Code promo
                  <input className="field mt-1" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Essayez DOM10" />
                </label>
                {coupon && <p className={`mt-1 text-sm ${valid ? 'text-ok' : 'text-bad'}`}>{valid ? `Remise de 10 % : ${money(discount)}` : 'Ce code n\'existe pas.'}</p>}
                <p className="mt-4 flex justify-between text-lg font-semibold"><span>Total</span><span>{money(subtotal - discount)}</span></p>
                <button onClick={order} className="btn btn-primary mt-3 w-full">Commander</button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="panel p-5">
            <p className="text-muted">Chiffre d'affaires</p>
            <p className="font-display text-4xl font-bold">{money(orders.reduce((s, o) => s + o.total, 0))}</p>
            <h3 className="mt-6 text-xl font-semibold">Commandes</h3>
            {!orders.length && <p className="mt-2 text-muted">Aucune commande pour l'instant. <button className="link" onClick={() => setView('client')}>Passer une commande</button></p>}
            <ul className="mt-2 divide-y divide-line">
              {orders.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span>
                    <strong className="font-semibold">Facture n° {o.id}, {money(o.total)}</strong>
                    <span className="block text-sm text-muted">{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}{o.discount > 0 && `, remise ${money(o.discount)}`}</span>
                  </span>
                  <select className="field w-44" aria-label={`Statut de la commande ${o.id}`} value={o.state} onChange={(e) => setOrders((all) => all.map((x) => (x.id === o.id ? { ...x, state: Number(e.target.value) } : x)))}>
                    {states.map((s, i) => <option key={s} value={i}>{s}</option>)}
                  </select>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            {sold.length > 0 && (
              <div className="panel p-5">
                <h3 className="text-xl font-semibold">Unités vendues</h3>
                <ul className="mt-3 space-y-3">
                  {sold.map((p) => (
                    <li key={p.name}>
                      <span className="flex justify-between text-[.9375rem]"><span>{p.name}</span><span className="tabular-nums">{p.qty}</span></span>
                      <span className="mt-1 block h-3 rounded-r" style={{ width: `${(p.qty / sold[0].qty) * 100}%`, background: 'var(--series-1)' }} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="panel p-5">
              <h3 className="text-xl font-semibold">Stock</h3>
              <ul className="mt-2 divide-y divide-line">
                {products.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-2 py-1.5">
                    <span>{p.name}</span>
                    <span className="flex items-center gap-3">
                      <span className={stock[p.id] <= 3 ? 'font-semibold text-warn' : 'text-muted'}>{stock[p.id]}{stock[p.id] <= 3 && ', stock bas'}</span>
                      <button className="btn btn-ghost btn-sm" aria-label={`Réapprovisionner ${p.name}`} onClick={() => setStock((s) => ({ ...s, [p.id]: s[p.id] + 10 }))}>+10</button>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
