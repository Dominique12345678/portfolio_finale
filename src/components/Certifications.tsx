import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, type MotionValue } from 'motion/react';
import { useRange } from '../useRange';
import { ExternalLink } from 'lucide-react';
import { certifications } from '../data';
import type { Certification } from '../types';

/* Les certificats partent d'une pile au centre et se rangent au fil du scroll. */
const from = [{ x: 54, y: 40, r: -9 }, { x: -54, y: 40, r: 7 }, { x: 54, y: -40, r: 5 }, { x: -54, y: -40, r: -6 }, { x: 0, y: -60, r: 3 }];

function Sheet({ c, i, p }: { c: Certification; i: number; p: MotionValue<number> }) {
  const still = useReducedMotion();
  const narrow = useState(() => !matchMedia('(min-width: 768px)').matches)[0];
  const f = narrow ? { x: 0, y: 12, r: from[i % 5].r / 3 } : from[i % 5];
  const x = useRange(p, [0, 1], [`${f.x}%`, '0%']);
  const y = useRange(p, [0, 1], [`${f.y}%`, '0%']);
  const rotate = useRange(p, [0, 1], [f.r, 0]);
  return (
    <motion.li style={still ? undefined : { x, y, rotate, zIndex: 5 - i }} className={`relative ${i === 4 ? 'md:col-span-2' : ''}`}>
      <a
        id={`cert-${c.id}`}
        href={c.credentialUrl}
        target="_blank"
        rel="noreferrer"
        className="flex h-full min-h-64 flex-col bg-ice p-6 text-[#04103a] shadow-[0_6px_20px_#0005] transition-colors hover:bg-white sm:p-8"
      >
        <span className="flex items-start justify-between gap-4 font-semibold">
          <span>n8n Academy, {c.id.toUpperCase()}</span>
          <span className="whitespace-nowrap text-right">{c.date}</span>
        </span>
        <span className="mt-6 block max-w-[38rem] font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.12]">{c.title}</span>
        <span className="mt-4 block max-w-[28rem] leading-snug">{c.details}</span>
        <span className="mt-auto flex items-center gap-2 pt-6 font-bold text-royal underline underline-offset-4">Vérifier le certificat <ExternalLink size={17} /></span>
      </a>
    </motion.li>
  );
}

export default function Certifications() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 30%'] });
  return (
    <section id="certifications" className="bg-linear-to-b from-black via-royal to-black py-24 md:py-36">
      <div className="mx-auto max-w-[70rem] px-5 sm:px-8">
        <h2 id="certifications-heading" className="title">Certifié n8n</h2>
        <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-ice md:text-xl">Cinq formations de n8n Academy validées en décembre 2026. Chaque certificat s'ouvre sur le site de n8n, avec mon nom et sa date.</p>
        <ul ref={ref} className="mt-14 grid gap-5 md:grid-cols-2">
          {certifications.map((c, i) => <Sheet key={c.id} c={c} i={i} p={scrollYProgress} />)}
        </ul>
        <p className="mt-10 text-ice">
          J'ai aussi suivi « Start Writing Prompts like a Pro » de Vanderbilt University. <a className="link" href="/images/Start Writing Prompts like a Pro.webp" target="_blank" rel="noreferrer">Voir le certificat</a>
        </p>
      </div>
    </section>
  );
}
