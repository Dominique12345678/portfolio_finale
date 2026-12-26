import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Play, RotateCcw } from 'lucide-react';

/** Avance d'une étape toutes les `ms`. step = -1 au repos, = count une fois terminé. */
export function useRun(count: number, ms = 650) {
  const [step, setStep] = useState(-1);
  const timer = useRef<number>(0);
  useEffect(() => {
    if (step < 0 || step >= count) return;
    timer.current = window.setTimeout(() => setStep((s) => s + 1), ms);
    return () => clearTimeout(timer.current);
  }, [step, count, ms]);
  return { step, running: step >= 0 && step < count, done: step >= count, start: () => setStep(0), reset: () => setStep(-1) };
}

export interface Node { name: string; detail: string }

export function Track({ nodes, step }: { nodes: Node[]; step: number }) {
  return (
    <ol className="flex flex-col gap-2 md:flex-row md:gap-0">
      {nodes.map((n, i) => {
        const state = step > i ? 'done' : step === i ? 'active' : 'idle';
        return (
          <li key={i} className="flex flex-1 items-center">
            {i > 0 && <span aria-hidden="true" className={`hidden h-0.5 w-5 shrink-0 md:block ${step >= i ? 'bg-[var(--series-1)]' : 'bg-line'}`} />}
            <span
              className={`flex min-h-16 w-full flex-1 items-center justify-between gap-2 rounded-lg border-2 bg-surface px-3 py-2 transition-colors ${
                state === 'active' ? 'border-mango' : state === 'done' ? 'border-[var(--series-1)]' : 'border-line'
              }`}
            >
              <span>
                <span className="block text-[.9375rem] font-semibold leading-tight">{n.name}</span>
                <span className="block text-sm leading-tight text-muted">{n.detail}</span>
              </span>
              {state === 'done' && <Check size={16} className="shrink-0 text-ok" aria-label="terminé" />}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function RunButton({ running, done, onClick, label = 'Exécuter le workflow', disabled }: { running: boolean; done: boolean; onClick: () => void; label?: string; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={running || disabled} className="btn btn-primary">
      {done ? <RotateCcw size={17} /> : <Play size={17} fill="currentColor" />}
      {running ? 'Exécution…' : done ? 'Relancer' : label}
    </button>
  );
}

export function Result({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="panel pop p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 leading-relaxed">{children}</div>
    </div>
  );
}

export const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
