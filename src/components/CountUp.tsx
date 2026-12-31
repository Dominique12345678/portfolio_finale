import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

/** Compte de 0 jusqu'au total, à chaque fois que le chiffre revient à l'écran. */
export default function CountUp({ to, className = '' }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const seen = useInView(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || still || !seen) return;
    el.textContent = '0';
    const run = animate(0, to, {
      duration: 2.2,
      delay: 0.5,
      ease: [0.2, 0.6, 0.3, 1],
      onUpdate: (v) => { el.textContent = String(Math.round(v)); }
    });
    return () => { run.stop(); el.textContent = String(to); };
  }, [to, still, seen]);

  return (
    <strong className={className}>
      <span className="sr-only">{to} </span>
      <span ref={ref} aria-hidden="true" className="inline-block tabular-nums" style={{ minWidth: `${String(to).length}ch` }}>{to}</span>
    </strong>
  );
}
