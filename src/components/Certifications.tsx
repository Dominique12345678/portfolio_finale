import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, type MotionValue } from 'motion/react';
import { ExternalLink, X, ZoomIn } from 'lucide-react';
import { useRange } from '../useRange';
import { certifications, otherCertifications } from '../data';
import type { Certification } from '../types';

type Show = (c: Certification) => void;

/* Les certificats partent d'une pile au centre et se rangent au fil du scroll. */
const from = [{ x: 50, y: 34, r: -9 }, { x: -50, y: 34, r: 7 }, { x: 90, y: -50, r: 5 }, { x: 0, y: -50, r: -4 }, { x: -90, y: -50, r: -7 }];

const site = (c: Certification) => (c.credentialUrl?.includes('coursera') ? 'Coursera' : 'n8n');

function Thumb({ c, show, className = '' }: { c: Certification; show: Show; className?: string }) {
  return (
    <button onClick={() => show(c)} aria-label={`Agrandir le certificat ${c.title}`} className={`group relative block w-full overflow-hidden ${className}`}>
      <img src={c.image} alt="" loading="lazy" className="h-full w-full object-contain" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-md bg-electric text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ZoomIn size={18} /></span>
    </button>
  );
}

function Verify({ c }: { c: Certification }) {
  return (
    <a id={`cert-${c.id}`} href={c.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-royal underline underline-offset-4">
      Vérifier sur {site(c)} <ExternalLink size={17} />
    </a>
  );
}

function Sheet({ c, i, p, show }: { c: Certification; i: number; p: MotionValue<number>; show: Show }) {
  const still = useReducedMotion();
  const narrow = useState(() => !matchMedia('(min-width: 768px)').matches)[0];
  const f = narrow ? { x: 0, y: 12, r: from[i].r / 3 } : from[i];
  const x = useRange(p, [0, 1], [`${f.x}%`, '0%']);
  const y = useRange(p, [0, 1], [`${f.y}%`, '0%']);
  const rotate = useRange(p, [0, 1], [f.r, 0]);
  return (
    <motion.li style={still ? undefined : { x, y, rotate, zIndex: 5 - i }} className={`relative flex flex-col bg-ice text-[#04103a] shadow-[0_6px_20px_#0005] ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
      <Thumb c={c} show={show} className="aspect-[1600/1131]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-semibold">{c.id.toUpperCase()}, {c.date}</p>
        <h3 className={`mt-2 leading-[1.15] ${i < 2 ? 'text-[1.7rem] lg:text-[2.1rem]' : 'text-[1.5rem] lg:text-[1.6rem]'}`}>{c.title}</h3>
        <p className="mb-3 mt-2 leading-snug">{c.details}</p>
        <div className="mt-auto"><Verify c={c} /></div>
      </div>
    </motion.li>
  );
}

export default function Certifications() {
  const ref = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [cert, setCert] = useState(certifications[0]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 30%'] });
  const show: Show = (c) => { setCert(c); dialog.current?.showModal(); };

  return (
    <section id="certifications" className="bg-linear-to-b from-black via-royal via-35% to-black py-24 md:py-36">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <h2 id="certifications-heading" className="title">Certifié n8n</h2>
        <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-ice md:text-xl">Cinq formations de n8n Academy validées en décembre 2026. Agrandissez un certificat, ou vérifiez-le sur le site de n8n.</p>
        <ul ref={ref} className="mt-14 grid gap-5 md:grid-cols-6">
          {certifications.map((c, i) => <Sheet key={c.id} c={c} i={i} p={scrollYProgress} show={show} />)}
        </ul>

        <h2 className="mt-24 text-3xl leading-tight md:mt-32 md:text-5xl">Mes autres certifications</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {otherCertifications.map((c) => (
            <li key={c.id}>
              <Thumb c={c} show={show} className="aspect-[1649/1275] bg-white" />
              <h3 className="mt-3 text-lg leading-snug sm:text-xl">{c.title}</h3>
              <p className="mt-1 text-muted">{c.issuer}, {c.date}</p>
              <a href={c.credentialUrl} target="_blank" rel="noreferrer" aria-label={`Vérifier ${c.title} sur Coursera`} className="link inline-flex min-h-11 items-center gap-2">Vérifier <ExternalLink size={15} /></a>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="cert-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="project m-auto max-h-none w-[min(68rem,calc(100vw-1.5rem))] bg-ice text-[#04103a]"
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-5 pr-2">
          <h3 id="cert-title" className="text-xl leading-tight sm:text-2xl">{cert.title}</h3>
          <div className="flex shrink-0 items-center gap-2">
            {cert.credentialUrl && <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center gap-2 px-2 font-bold text-royal underline underline-offset-4 sm:flex">Vérifier sur {site(cert)} <ExternalLink size={17} /></a>}
            <button onClick={() => dialog.current?.close()} aria-label="Fermer" className="grid size-11 place-items-center rounded bg-royal text-white"><X size={20} /></button>
          </div>
        </div>
        <img src={cert.image} alt={`Certificat ${cert.title}, ${cert.issuer}, au nom de Yao Dominique Koto`} className="mx-auto block max-h-[80svh] max-w-full object-contain" />
        {cert.credentialUrl && <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 font-bold text-royal underline underline-offset-4 sm:hidden">Vérifier sur {site(cert)} <ExternalLink size={17} /></a>}
      </dialog>
    </section>
  );
}
