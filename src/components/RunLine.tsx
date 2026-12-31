import { Check } from 'lucide-react';
import { sections, useCurrentSection } from '../sections';

/** La page s'exécute comme un workflow : chaque section atteinte valide son nœud. */
export default function RunLine() {
  const current = useCurrentSection();
  return (
    <nav aria-label="Avancement dans la page" className={`fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-300 min-[1400px]:block ${current < 0 ? 'pointer-events-none opacity-0' : ''}`}>
      <ol>
        {sections.map((s, i) => (
          <li key={s.href} className="relative">
            {i > 0 && (
              <span aria-hidden="true" className="ml-[13px] block h-12 w-0.5 bg-line">
                <span className={`block h-full w-full origin-top bg-spark transition-transform duration-500 ${i <= current ? '' : 'scale-y-0'}`} />
              </span>
            )}
            <a href={s.href} tabIndex={current < 0 ? -1 : undefined} aria-current={i === current ? 'location' : undefined} className="group flex h-7 items-center gap-3">
              <span className={`grid size-7 place-items-center rounded-md border-2 transition-colors duration-500 ${i <= current ? 'border-spark bg-electric text-white' : 'border-line bg-black text-transparent'}`}>
                <Check size={15} strokeWidth={3} />
              </span>
              <span className={`text-sm font-semibold transition-opacity ${i === current ? 'text-white' : 'text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>{s.name}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
