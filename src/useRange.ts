import { transform, useTransform, type MotionValue } from 'motion/react';

/** Relie une valeur à l'avancement du scroll (0 à 1). */
export function useRange<T extends string | number>(p: MotionValue<number>, from: number[], to: T[]) {
  const map = transform(from, to);
  return useTransform(() => map(p.get()));
}
