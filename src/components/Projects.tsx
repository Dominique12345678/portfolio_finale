import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Github, Play } from 'lucide-react';
import { projects } from '../data';
import type { Project } from '../types';
import ProjectDialog, { type DialogTab } from './ProjectDialog';
import PowerBiCover from './demos/PowerBiCover';

export type ProjectFilter = 'all' | 'web' | 'powerbi' | 'automation';

const groups = [
  { id: 'web', label: 'Applications web', cols: 'md:grid-cols-2 lg:grid-cols-3' },
  { id: 'powerbi', label: 'Tableaux de bord Power BI', cols: 'sm:grid-cols-2 lg:grid-cols-3' },
  { id: 'automation', label: 'Automatisations n8n et IA', cols: 'md:grid-cols-2 lg:grid-cols-3' },
] as const;

const filters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'web', label: 'Web' },
  { id: 'powerbi', label: 'Power BI' },
  { id: 'automation', label: 'Automatisations' },
];

interface Props {
  filter: ProjectFilter;
  setFilter: (f: ProjectFilter) => void;
}

/** Une démo a une adresse partageable : /#demo-web4 */
const fromHash = () => {
  const m = window.location.hash.match(/^#(demo|projet)-(\w+)$/);
  const project = m && projects.find((p) => p.id === m[2]);
  return project ? { project, tab: (m![1] === 'demo' ? 'demo' : 'details') as DialogTab } : null;
};

const MailAgent = lazy(() => import('./demos/MailAgentDemo'));

export default function Projects({ filter, setFilter }: Props) {
  const [open, setOpen] = useState(fromHash);
  const opener = useRef<HTMLElement | null>(null);

  // Le bouton Retour du navigateur ferme la démo.
  useEffect(() => {
    const sync = () => setOpen(fromHash());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  // À la fermeture, le focus revient au bouton qui a ouvert la démo.
  useEffect(() => {
    if (open) return;
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, [open]);

  const show = (project: Project, tab: DialogTab) => {
    const url = `#${tab === 'demo' ? 'demo' : 'projet'}-${project.id}`;
    if (open) {
      history.replaceState(history.state, '', url);
    } else {
      opener.current = document.activeElement as HTMLElement;
      history.pushState({ demo: true }, '', url);
    }
    setOpen({ project, tab });
  };
  const close = () => {
    if (history.state?.demo) return history.back();
    history.replaceState(null, '', window.location.pathname);
    setOpen(null);
  };

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="projects-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Des projets à essayer
        </h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted">
          Chaque projet a sa démo, utilisable ici sans compte ni installation.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
          {filters.map((f) => (
            <button key={f.id} id={`project-filter-${f.id}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className="btn btn-ghost">
              {f.label}
            </button>
          ))}
        </div>

        {(filter === 'all' || filter === 'automation') && (
          <div id="agent" className="mt-12 rounded-xl border-2 border-petrol bg-surface p-5 dark:border-line sm:p-8">
            <h3 className="text-2xl font-semibold md:text-3xl">Donnez une consigne à mon agent e-mail</h3>
            <p className="mb-6 mt-2 max-w-[65ch] leading-relaxed text-muted">
              Il comprend la phrase, trouve l'adresse et rédige le message. Ici, tout est simulé : aucun e-mail ne part.
            </p>
            <Suspense fallback={<div className="min-h-[34rem] md:min-h-[26rem]" />}>
              <MailAgent />
            </Suspense>
          </div>
        )}

        {groups
          .filter((g) => filter === 'all' || filter === g.id)
          .map((g) => (
            <div key={g.id} className="mt-14">
              <h3 className="text-2xl font-semibold md:text-3xl">{g.label}</h3>
              <ul className={`mt-6 grid gap-x-8 gap-y-12 ${g.cols}`}>
                {projects
                  .filter((p) => p.category === g.id)
                  .map((p, i) => {
                    const lead = i === 0 && g.id !== 'powerbi';
                    return (
                    <li key={p.id} id={`project-card-${p.id}`} className={lead ? 'grid gap-x-8 md:col-span-full md:grid-cols-[1.55fr_1fr] md:items-center' : 'flex flex-col'}>
                      <button
                        onClick={() => show(p, 'demo')}
                        aria-label={`Lancer la démo de ${p.title}`}
                        className="cover group relative block w-full overflow-hidden rounded-xl border border-line bg-surface"
                      >
                        {p.image ? (
                          <img
                            src={p.image}
                            alt=""
                            loading="lazy"
                            className={`aspect-[2/1] w-full ${p.category === 'automation' ? 'bg-[#1c1c1c] object-contain' : 'object-cover object-top'} ${p.id === 'auto3' ? '!bg-white' : ''}`}
                          />
                        ) : (
                          <PowerBiCover id={p.id} />
                        )}
                        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-mango text-[#10211f] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                          <Play size={22} fill="currentColor" />
                        </span>
                      </button>
                      <div className="flex flex-1 flex-col">
                      <h4 className={`mt-4 font-display font-semibold leading-snug ${lead ? 'text-2xl md:mt-0 md:text-4xl' : 'text-xl'}`}>{p.title.replace('Power BI Dashboard - ', '')}</h4>
                      <p className={`mt-2 leading-relaxed text-muted ${lead ? 'md:mt-4 md:text-lg' : ''}`}>{p.description}</p>
                      <p className="mt-3 text-[.9375rem] font-medium">{p.technologies.slice(0, 4).join(', ')}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                        <button onClick={() => show(p, 'demo')} className="btn btn-primary btn-sm">Lancer la démo</button>
                        <button onClick={() => show(p, 'details')} className="btn btn-ghost btn-sm">Détails</button>
                        {p.github && p.category === 'web' && (
                          <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-sm hover:text-link">
                            <Github size={16} /> Code
                          </a>
                        )}
                      </div>
                      </div>
                    </li>
                    );
                  })}
              </ul>
            </div>
          ))}
      </div>

      {open && (
        <ProjectDialog key={open.project.id} project={open.project} tab={open.tab} onTab={(t) => show(open.project, t)} onClose={close} />
      )}
    </section>
  );
}
