import { useMemo, useState } from 'react';
import qrcode from 'qrcode-generator';

type Status = 'Disponible' | 'Assigné' | 'En maintenance' | 'Hors service';
type Role = 'Administrateur' | 'Technicien IT' | 'Utilisateur';
interface Device { id: string; name: string; category: string; user: string; status: Status; history: string[] }
interface Ticket { id: number; device: string; issue: string; priority: string; state: 'Ouvert' | 'Pris en charge' | 'Résolu'; cost?: number }

const ME = 'Afi Mensah';
const people = [ME, 'Kodjo Amouzou', 'Essi Lawson'];
const seed: Device[] = [
  { id: 'PC-001', name: 'Dell Latitude 5440', category: 'Laptop', user: ME, status: 'Assigné', history: [`Attribué à ${ME}`, 'Ajouté au parc'] },
  { id: 'PC-002', name: 'HP ProBook 450', category: 'Laptop', user: '', status: 'Disponible', history: ['Ajouté au parc'] },
  { id: 'EC-014', name: 'Écran Samsung 24"', category: 'Écran', user: ME, status: 'Assigné', history: [`Attribué à ${ME}`, 'Ajouté au parc'] },
  { id: 'IM-003', name: 'Epson EcoTank L3250', category: 'Imprimante', user: '', status: 'Disponible', history: ['Ajouté au parc'] },
  { id: 'PC-007', name: 'Lenovo ThinkPad E14', category: 'Laptop', user: 'Kodjo Amouzou', status: 'Assigné', history: ['Attribué à Kodjo Amouzou', 'Ajouté au parc'] },
];
const tone: Record<Status, string> = { Disponible: 'text-ok', Assigné: 'text-link', 'En maintenance': 'text-warn', 'Hors service': 'text-bad' };

function Qr({ text }: { text: string }) {
  const html = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  }, [text]);
  return <div role="img" aria-label={`QR code de l'équipement ${text}`} className="size-36 shrink-0 overflow-hidden rounded-lg bg-white" dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function ParcDemo() {
  const [role, setRole] = useState<Role>('Administrateur');
  const [devices, setDevices] = useState(seed);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selected, setSelected] = useState('PC-001');
  const [query, setQuery] = useState('');
  const [issue, setIssue] = useState('');
  const [priority, setPriority] = useState('Moyenne');
  const [cost, setCost] = useState('15000');

  const visible = devices.filter(
    (d) => (role !== 'Utilisateur' || d.user === ME) && `${d.id} ${d.name} ${d.category} ${d.user}`.toLowerCase().includes(query.toLowerCase()),
  );
  const device = visible.find((d) => d.id === selected) ?? visible[0];
  const active = device && tickets.find((t) => t.device === device.id && t.state !== 'Résolu');

  const change = (id: string, patch: Partial<Device>, log: string) =>
    setDevices((all) => all.map((d) => (d.id === id ? { ...d, ...patch, history: [log, ...d.history] } : d)));
  const move = (id: number, patch: Partial<Ticket>) => setTickets((all) => all.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Rôle">
        {(['Administrateur', 'Technicien IT', 'Utilisateur'] as Role[]).map((r) => (
          <button key={r} aria-pressed={role === r} onClick={() => setRole(r)} className="btn btn-ghost btn-sm">{r}</button>
        ))}
        <span className="text-[.9375rem] text-muted">
          {role === 'Utilisateur' ? `${ME} ne voit que son matériel.` : role === 'Technicien IT' ? 'Prend en charge les tickets.' : 'Attribue le matériel et suit tout le parc.'}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="panel overflow-hidden">
          <div className="p-3">
            <input className="field" type="search" placeholder="Rechercher un équipement" aria-label="Rechercher un équipement" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <ul className="divide-y divide-line border-t border-line">
            {visible.map((d) => (
              <li key={d.id}>
                <button
                  onClick={() => setSelected(d.id)}
                  aria-current={device?.id === d.id}
                  className={`grid w-full grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 text-left ${device?.id === d.id ? 'bg-sunken' : 'hover:bg-canvas'}`}
                >
                  <span>
                    <span className="block font-semibold">{d.name}</span>
                    <span className="block text-sm text-muted">{d.id}, {d.category}{d.user && `, ${d.user}`}</span>
                  </span>
                  <span className={`text-sm font-semibold ${tone[d.status]}`}>{d.status}</span>
                </button>
              </li>
            ))}
            {!visible.length && <li className="p-6 text-muted">Aucun équipement ne correspond.</li>}
          </ul>
        </div>

        {device && (
          <div className="panel space-y-5 p-5">
            <div className="flex gap-4">
              <Qr text={`G-PARC ${device.id} | ${device.name} | ${device.status}`} />
              <div>
                <h3 className="text-xl font-semibold leading-tight">{device.name}</h3>
                <p className={`mt-1 font-semibold ${tone[device.status]}`}>{device.status}</p>
                <p className="mt-2 text-sm text-muted">Scannez ce QR code avec votre téléphone : il contient la fiche.</p>
              </div>
            </div>

            {role === 'Administrateur' && !active && (
              <label className="block font-medium">
                Attribuer à
                <select
                  className="field mt-1"
                  value={device.user}
                  onChange={(e) => {
                    const user = e.target.value;
                    change(device.id, { user, status: user ? 'Assigné' : 'Disponible' }, user ? `Attribué à ${user}` : 'Retourné au stock');
                  }}
                >
                  <option value="">Personne (au stock)</option>
                  {people.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
            )}

            {role === 'Utilisateur' && !active && (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setTickets((t) => [{ id: t.length + 1, device: device.id, issue, priority, state: 'Ouvert' }, ...t]);
                  change(device.id, { status: 'En maintenance' }, `Ticket ouvert : ${issue}`);
                  setIssue('');
                }}
              >
                <label className="block font-medium">
                  Quel est le problème ?
                  <input required className="field mt-1" value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="L'écran reste noir au démarrage" />
                </label>
                <label className="block font-medium">
                  Priorité
                  <select className="field mt-1" value={priority} onChange={(e) => setPriority(e.target.value)}>
                    {['Basse', 'Moyenne', 'Haute'].map((p) => <option key={p}>{p}</option>)}
                  </select>
                </label>
                <button className="btn btn-primary">Ouvrir un ticket</button>
              </form>
            )}

            {active && (
              <div className="rounded-lg bg-sunken p-4">
                <p className="font-semibold">Ticket n° {active.id}, priorité {active.priority.toLowerCase()}</p>
                <p className="mt-1">{active.issue}</p>
                <p className="mt-1 text-sm text-muted">{active.state}</p>
                {role === 'Technicien IT' && active.state === 'Ouvert' && (
                  <button className="btn btn-primary btn-sm mt-3" onClick={() => { move(active.id, { state: 'Pris en charge' }); change(device.id, {}, 'Ticket pris en charge'); }}>
                    Prendre en charge
                  </button>
                )}
                {role === 'Technicien IT' && active.state === 'Pris en charge' && (
                  <div className="mt-3 flex flex-wrap items-end gap-3">
                    <label className="text-sm font-medium">
                      Coût (FCFA)
                      <input type="number" min="0" className="field mt-1 w-36" value={cost} onChange={(e) => setCost(e.target.value)} />
                    </label>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        move(active.id, { state: 'Résolu', cost: Number(cost) || 0 });
                        change(device.id, { status: device.user ? 'Assigné' : 'Disponible' }, `Réparé, coût ${(Number(cost) || 0).toLocaleString('fr-FR')} FCFA`);
                      }}
                    >
                      Clore le ticket
                    </button>
                  </div>
                )}
                {role !== 'Technicien IT' && <p className="mt-2 text-sm">Passez au rôle Technicien IT pour le traiter.</p>}
              </div>
            )}

            {role === 'Technicien IT' && !active && <p className="text-muted">Aucun ticket sur cet appareil. Ouvrez-en un avec le rôle Utilisateur.</p>}

            <div aria-live="polite">
              <h4 className="font-semibold">Historique</h4>
              <ol className="mt-2 space-y-1 text-[.9375rem] text-muted">
                {device.history.map((h, i) => <li key={device.history.length - i}>{h}</li>)}
              </ol>
            </div>
          </div>
        )}
      </div>
      <p className="text-[.9375rem]">
        {tickets.filter((t) => t.state !== 'Résolu').length} ticket(s) en cours. Coût total des réparations :{' '}
        <strong>{tickets.reduce((s, t) => s + (t.cost ?? 0), 0).toLocaleString('fr-FR')} FCFA</strong>
      </p>
    </div>
  );
}
