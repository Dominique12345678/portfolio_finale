import { ArrowDown, BarChart3, Check, FileText, Globe, Workflow } from 'lucide-react';
import type { CSSProperties } from 'react';
import { personalInfo, projects } from '../data';
import type { ProjectFilter } from './Projects';

const branches = [
  { id: 'web', icon: Globe, title: 'Applications web', detail: 'Django, React, FastAPI' },
  { id: 'powerbi', icon: BarChart3, title: 'Tableaux de bord', detail: 'Power BI et DAX' },
  { id: 'automation', icon: Workflow, title: 'Automatisations', detail: 'n8n, agents IA, Telegram' },
] as const;

/* Les fils partent du portrait (à droite) et rejoignent chaque nœud. */
const wires = [
  'M 1010 0 C 1010 62, 190 18, 190 80',
  'M 1010 0 C 1010 56, 600 24, 600 80',
  'M 1010 0 L 1010 80',
];

export default function Hero({ onPick }: { onPick: (f: ProjectFilter) => void }) {
  return (
    <section id="home" className="bg-petrol text-white">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 md:pb-16 md:pt-12">
        <div className="grid items-end gap-10 md:grid-cols-[1fr_auto] lg:gap-16">
          <div className="md:pb-6">
            <h1 id="hero-title" className="text-[clamp(2.75rem,7.2vw,5.5rem)] font-extrabold leading-[.95] tracking-[-.03em]">
              Yao Dominique <span className="text-mango">Koto</span>
            </h1>
            <p id="hero-description" className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mist md:text-xl">
              Développeur web et data à Lomé. Je construis des applications, des tableaux de bord et des
              automatisations qui retirent du travail répétitif aux équipes.
            </p>
            <div id="hero-actions" className="mt-8 flex flex-wrap gap-3">
              <a id="hero-cta-projects" href="#projects" className="btn btn-primary">
                Essayer mes projets <ArrowDown size={18} />
              </a>
              <a
                id="hero-cta-cv"
                href={personalInfo.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn border border-white/35 hover:border-white hover:bg-white/10"
              >
                <FileText size={18} /> Consulter mon CV
              </a>
            </div>
          </div>
          <img
            src={personalInfo.avatar}
            alt="Portrait de Yao Dominique Koto"
            width={900}
            height={1352}
            fetchPriority="high"
            className="aspect-[4/5] w-52 rounded-xl object-cover object-[50%_35%] sm:w-60 md:w-64 lg:w-72"
          />
        </div>

        <svg aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none" className="hidden h-16 w-full md:block" fill="none">
          {wires.map((d, i) => (
            <path key={d} d={d} pathLength={1} stroke="#ffb627" strokeWidth="2" className="wire" style={{ '--i': i } as CSSProperties} />
          ))}
        </svg>

        <ul className="mt-10 grid gap-3 md:mt-0 md:grid-cols-3 md:gap-5">
          {branches.map(({ id, icon: Icon, title, detail }, i) => (
            <li key={id}>
              <a
                href="#projects"
                onClick={() => onPick(id)}
                style={{ '--i': i } as CSSProperties}
                className="node flex h-full items-center gap-4 rounded-xl border-2 border-[#4f8f83] bg-petrol-deep p-4 transition-colors hover:!border-mango"
              >
                <Icon size={26} className="shrink-0 text-mango" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold leading-tight">{title}</span>
                  <span className="block text-[.9375rem] text-mist">
                    {projects.filter((p) => p.category === id).length} projets · {detail}
                  </span>
                </span>
                <Check size={20} strokeWidth={3} aria-hidden="true" className="node-check shrink-0 text-mango" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
