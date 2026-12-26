import { useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { certifications } from '../data';
import type { Certification } from '../types';

const AI = ['writing-prompts-pro', 'gen-ai-elevate-ds'];
const CAREER = ['ds-career-guide'];
const [main, ...others] = certifications;

const groups = [
  { title: 'Data science et Python', items: others.filter((c) => !AI.includes(c.id) && !CAREER.includes(c.id)) },
  { title: 'IA générative', items: others.filter((c) => AI.includes(c.id)) },
  { title: 'Carrière', items: others.filter((c) => CAREER.includes(c.id)) },
];

export default function Certifications() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [cert, setCert] = useState<Certification>(main);

  const show = (c: Certification) => {
    setCert(c);
    dialog.current?.showModal();
  };

  return (
    <section id="certifications" className="border-t border-line bg-sunken py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="certifications-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          {certifications.length} certifications
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <button onClick={() => show(main)} className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white">
              <img src={main.image} alt={`Certificat : ${main.title}`} width={1649} height={1275} loading="lazy" className="h-auto w-full" />
              <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-lg bg-petrol text-white">
                <ZoomIn size={20} />
              </span>
            </button>
            <h3 className="mt-5 text-2xl font-semibold">{main.title}</h3>
            <p className="mt-1 text-muted">
              Parcours professionnel {main.issuer} en 12 cours, délivré via Coursera.
            </p>
          </div>
          <div className="space-y-8">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="mb-1 text-xl font-semibold">{g.title}</h3>
                <ul className="divide-y divide-line border-y border-line">
                  {g.items.map((c) => (
                    <li key={c.id}>
                      <button
                        id={`cert-${c.id}`}
                        onClick={() => show(c)}
                        className="group flex min-h-11 w-full items-center justify-between gap-4 py-2 text-left"
                      >
                        <span className="font-medium group-hover:text-link group-hover:underline">{c.title}</span>
                        <span className="shrink-0 text-sm text-muted">{c.issuer === 'IBM' ? 'IBM' : 'Vanderbilt'}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="cert-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="project m-auto w-[min(56rem,calc(100vw-2rem))] rounded-xl bg-surface text-ink"
      >
        <div className="flex items-center justify-between gap-4 p-4 pl-6">
          <div>
            <h3 id="cert-title" className="text-lg font-semibold leading-tight">{cert.title}</h3>
            <p className="text-sm text-muted">{cert.issuer}</p>
          </div>
          <button onClick={() => dialog.current?.close()} aria-label="Fermer" className="btn btn-ghost w-11 shrink-0 px-0">
            <X size={20} />
          </button>
        </div>
        <img src={cert.image} alt={`Certificat : ${cert.title}`} className="max-h-[75vh] w-full bg-white object-contain" />
      </dialog>
    </section>
  );
}
