import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, type MotionValue } from 'motion/react';
import { useRange } from '../useRange';
import { Github, Play } from 'lucide-react';
import { projects } from '../data';
import type { Project } from '../types';
import ProjectDialog, { type DialogTab } from './ProjectDialog';
import { demos } from './demos';

const LEAD = ['auto4', 'auto5', 'auto2', 'auto3'];
const byId = (id: string) => projects.find((p) => p.id === id)!;
const lead = LEAD.map(byId);
const rest = projects.filter((p) => p.category === 'automation' && !LEAD.includes(p.id) && p.id !== 'auto1');
const web = projects.filter((p) => p.category === 'web');

/** Une démo a une adresse partageable : /#demo-auto4 */
const fromHash = () => {
  const m = window.location.hash.match(/^#(demo|projet)-(\w+)$/);
  const project = m && projects.find((p) => p.id === m[2]);
  return project ? { project, tab: (m![1] === 'demo' ? 'demo' : 'details') as DialogTab } : null;
};

const MailAgent = lazy(() => import('./demos/MailAgentDemo'));
type Show = (p: Project, tab: DialogTab) => void;

/** Image du projet. Quand une vidéo existe, elle se lance sans le son au survol. */
function Media({ p, show, className = '', zoom }: { p: Project; show: Show; className?: string; zoom?: boolean }) {
  const wide = demos[p.id].video?.wide;
  const ref = useRef<HTMLVideoElement>(null);
  const play = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') ref.current?.play().catch(() => undefined); };
  return (
    <button onClick={() => show(p, 'demo')} onPointerEnter={play} onPointerLeave={() => ref.current?.pause()} aria-label={`Lancer la démo de ${p.title}`} className={`group relative block w-full overflow-hidden bg-[#171717] ${className}`}>
      {wide
        ? <video ref={ref} src={wide.src} poster={wide.poster} muted loop playsInline preload="none" className={`absolute inset-0 h-full w-full object-contain ${zoom ? 'transition-transform duration-300 lg:scale-150 lg:group-hover:scale-100' : ''}`} />
        : <img src={p.image} alt="" loading="lazy" className={`absolute inset-0 h-full w-full ${p.category === 'web' ? 'object-cover object-top' : 'object-contain p-3'} ${p.id === 'auto3' ? 'hue-rotate-180 invert' : ''}`} />}
      <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-md bg-electric text-white transition-transform group-hover:scale-110"><Play size={20} fill="currentColor" /></span>
    </button>
  );
}

function Actions({ p, show }: { p: Project; show: Show }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={() => show(p, 'demo')} className="btn btn-primary">Lancer la démo</button>
      <button onClick={() => show(p, 'details')} className="btn btn-ghost">Détails</button>
      {p.github && p.category === 'web' && <a href={p.github} target="_blank" rel="noreferrer" className="btn px-2 text-link hover:text-white"><Github size={17} /> Code</a>}
    </div>
  );
}

/* Sur grand écran, chaque fiche se pose sur la précédente, qui recule. */
function LeadCard({ p, i, show, progress }: { p: Project; i: number; show: Show; progress: MotionValue<number> }) {
  const still = useReducedMotion();
  const last = i === lead.length - 1;
  const span = last ? [0, 1] : [i / (lead.length - 1), (i + 1) / (lead.length - 1)];
  const scale = useRange(progress, span, [1, last ? 1 : 0.92]);
  const dim = useRange(progress, span, [0, last ? 0 : 0.8]);
  return (
    <li id={`project-card-${p.id}`} className="stack:sticky stack:top-[5.5rem] stack:h-[calc(100svh-7rem)] mb-6 stack:mb-10">
      <motion.article style={still ? undefined : { scale }} className="relative flex h-full origin-top flex-col overflow-hidden border border-line bg-surface lg:grid lg:grid-cols-[1fr_1.35fr]">
        <div className="order-2 flex flex-col p-6 sm:p-9 lg:order-1 lg:p-11">
          <h3 className="text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[1.12]">{p.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-ice">{p.description}</p>
          <p className="mb-7 mt-4 text-muted">{p.technologies.slice(0, 4).join(', ')}</p>
          <div className="mt-auto"><Actions p={p} show={show} /></div>
        </div>
        <Media zoom p={p} show={show} className="order-1 aspect-video lg:order-2 lg:aspect-auto lg:h-full" />
        <motion.div aria-hidden="true" style={{ opacity: still ? 0 : dim }} className="pointer-events-none absolute inset-0 bg-black max-lg:hidden" />
      </motion.article>
    </li>
  );
}

function Small({ p, show }: { p: Project; show: Show }) {
  return (
    <li id={`project-card-${p.id}`} className="flex flex-col">
      <Media p={p} show={show} className="aspect-video" />
      <h3 className="mt-5 text-[1.75rem] leading-[1.15]">{p.title}</h3>
      <p className="mb-5 mt-3 max-w-[34rem] leading-relaxed text-muted">{p.description}</p>
      <div className="mt-auto"><Actions p={p} show={show} /></div>
    </li>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(fromHash);
  const opener = useRef<HTMLElement | null>(null);
  const pile = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: pile, offset: ['start start', 'end end'] });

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

  const show: Show = (project, tab) => {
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
    <section id="projects" className="pt-16 md:pt-24">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <h2 id="projects-heading" className="title max-w-[60rem]">Agents IA et automatisations</h2>
        <p className="mb-14 mt-5 max-w-[36rem] text-lg leading-relaxed text-ice md:text-xl">Chaque projet s'essaie ici, sans compte ni installation.</p>
        <ul ref={pile}>{lead.map((p, i) => <LeadCard key={p.id} p={p} i={i} show={show} progress={scrollYProgress} />)}</ul>
      </div>

      <div id="agent" className="relative z-10 mt-16 bg-royal py-16 md:mt-24 md:py-24">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
          <h2 className="title">Donnez-lui une consigne</h2>
          <p className="mb-9 mt-5 max-w-[40rem] text-lg leading-relaxed text-ice md:text-xl">
            Cet agent e-mail comprend la phrase, trouve l'adresse et rédige le message. Ici tout est simulé, aucun e-mail ne part. <button className="font-bold underline underline-offset-4" onClick={() => show(byId('auto1'), 'details')}>Comment il fonctionne</button>
          </p>
          <div className="border border-line bg-black p-5 sm:p-8">
            <Suspense fallback={<div className="min-h-[34rem] md:min-h-[26rem]" />}><MailAgent /></Suspense>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[76rem] px-5 pt-24 sm:px-8 md:pt-32">
        <h2 className="title">D'autres workflows n8n</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">{rest.map((p) => <Small key={p.id} p={p} show={show} />)}</ul>

        <h2 className="mt-28 text-3xl leading-tight md:text-5xl">Je développe aussi des applications web</h2>
        <ul className="mt-8">
          {web.map((p) => (
            <li key={p.id} id={`project-card-${p.id}`} className="grid items-center gap-x-8 gap-y-4 border-t border-line py-6 md:grid-cols-[11rem_1fr_auto]">
              <img src={p.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top md:w-44" />
              <div>
                <h3 className="text-2xl leading-tight">{p.title}</h3>
                <p className="mt-2 text-muted">{p.technologies.slice(0, 4).join(', ')}</p>
              </div>
              <Actions p={p} show={show} />
            </li>
          ))}
        </ul>
      </div>

      {open && <ProjectDialog key={open.project.id} project={open.project} tab={open.tab} onTab={(t) => show(open.project, t)} onClose={close} />}
    </section>
  );
}
