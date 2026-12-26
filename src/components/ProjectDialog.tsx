import { Suspense, useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { Project } from '../types';
import { demos } from './demos';

export type DialogTab = 'demo' | 'details';

interface Props {
  project: Project;
  tab: DialogTab;
  onTab: (t: DialogTab) => void;
  onClose: () => void;
}

function Details({ project: p }: { project: Project }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <div className="max-w-[68ch] space-y-8 leading-relaxed">
        <p className="text-lg">{p.longDescription || p.description}</p>
        {p.steps && (
          <div>
            <h3 className="text-xl font-semibold">Fonctionnement</h3>
            <ul className="mt-3 space-y-3">
              {p.steps.map((s) => {
                const [head, ...rest] = s.split(' : ');
                return <li key={s}>{rest.length ? <><strong className="font-semibold">{head} :</strong> {rest.join(' : ')}</> : s}</li>;
              })}
            </ul>
          </div>
        )}
        <div>
          <h3 className="text-xl font-semibold">Difficulté rencontrée</h3>
          <p className="mt-2">{p.difficulty}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Solution apportée</h3>
          <p className="mt-2">{p.solution}</p>
        </div>
      </div>
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold">Technologies</h3>
          <p className="mt-2 leading-relaxed">{p.technologies.join(', ')}</p>
        </div>
        {p.impacts && (
          <div>
            <h3 className="text-xl font-semibold">Bénéfices</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
              {p.impacts.map((i) => <li key={i}>{i.replace(/^[✓\-•\s]+/, '')}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectDialog({ project, tab, onTab, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { Demo, note, link, video } = demos[project.id];
  // Choisi à l'ouverture : tourner le téléphone ne doit pas relancer la vidéo.
  const [large] = useState(() => window.matchMedia('(min-width: 640px)').matches);
  const wide = large ? video?.wide : undefined;

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => d?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="project m-auto h-[100dvh] max-h-none w-full max-w-none bg-canvas text-ink sm:h-[92dvh] sm:w-[min(72rem,calc(100vw-2rem))] sm:rounded-xl"
    >
      <div className="flex h-full flex-col">
        <div className="border-b border-line bg-surface px-4 pt-3 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="project-title" className="pt-1.5 text-xl font-semibold leading-tight sm:text-2xl">{project.title}</h2>
            <button id="close-modal-btn" onClick={onClose} aria-label="Fermer" className="btn btn-ghost w-11 shrink-0 px-0"><X size={20} /></button>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
            <div role="tablist" className="flex gap-5">
              {([['demo', 'Démo'], ['details', 'Détails du projet']] as const).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls="project-panel"
                  onClick={() => onTab(id)}
                  className={`min-h-11 border-b-[3px] font-semibold ${tab === id ? 'border-mango text-ink' : 'border-transparent text-muted hover:text-ink'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex gap-4 text-[.9375rem]">
              {link && (
                <a href={link.href} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
                  {link.label} <ExternalLink size={15} />
                </a>
              )}
              {project.github && project.category === 'web' && (
                <a href={project.github} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5">
                  Code <Github size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
        <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === 'demo' ? (
            <>
              <p className="mb-5 max-w-[75ch] text-[.9375rem] leading-relaxed text-muted">{note}</p>
              <div className={!video ? undefined : wide ? 'grid gap-8' : 'grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]'}>
                {video && (
                  <figure className={`mx-auto w-full ${wide ? 'max-w-[56rem]' : 'max-w-[17rem]'}`}>
                    <video
                      src={(wide ?? video).src}
                      poster={(wide ?? video).poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={`Vidéo de présentation : ${project.title}`}
                      className={`${wide ? 'aspect-video' : 'aspect-[9/16]'} w-full rounded-xl bg-black`}
                    />
                    <figcaption className="mt-2 text-[.9375rem] text-muted">{video.caption}</figcaption>
                  </figure>
                )}
                <Suspense fallback={<p className="py-20 text-center text-muted">Chargement de la démo…</p>}>
                  <div className="min-w-0"><Demo project={project} /></div>
                </Suspense>
              </div>
            </>
          ) : (
            <Details project={project} />
          )}
        </div>
      </div>
    </dialog>
  );
}
