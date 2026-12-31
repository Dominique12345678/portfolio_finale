import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { services } from '../data';
import type { Service } from '../types';

function Row({ s }: { s: Service }) {
  const ref = useRef<HTMLLIElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'start 42%'] });
  return (
    <li ref={ref} id={`service-${s.id}`} className="grid items-end gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[1.5fr_1fr] md:py-10">
      <motion.h3 style={{ '--lit': still ? 1 : scrollYProgress } as never} className="lit pb-[.06em] text-[clamp(2.8rem,8.4vw,7.8rem)] leading-[1.12]">{s.title}</motion.h3>
      <p className="max-w-[32rem] text-lg leading-relaxed text-ice md:pb-2 md:text-xl">{s.description}</p>
    </li>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <h2 id="services-heading" className="mb-12 max-w-[34rem] text-2xl leading-tight text-spark md:text-3xl">Ce que je peux construire pour vous</h2>
        <ul>{services.map((s) => <Row key={s.id} s={s} />)}</ul>
      </div>
    </section>
  );
}
