import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useRange } from '../useRange';
import { Download } from 'lucide-react';
import { certifications, otherCertifications, personalInfo, projects } from '../data';
import CountUp from './CountUp';

const word = [...'AUTOMATISE'];
const autos = projects.filter((p) => p.category === 'automation').length;
const certTotal = certifications.length + otherCertifications.length;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const on = <T,>(value: T) => (still ? undefined : value);

  // Au scroll : le mot s'ouvre en deux, le portrait avance, les textes s'effacent.
  const left = useRange(p, [0, 0.7], ['0%', '-38%']);
  const right = useRange(p, [0, 0.7], ['0%', '38%']);
  const scale = useRange(p, [0, 0.7], [1, 1.22]);
  const texts = useRange(p, [0, 0.28], [1, 0]);
  const lift = useRange(p, [0, 0.35], [0, -70]);
  const shade = useRange(p, [0.35, 0.72], [0, 1]);
  const glow = useRange(p, [0, 0.5], [0.75, 1.5]);

  return (
    <section id="home" ref={ref} className="relative h-[165svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden bg-black">
        <motion.div aria-hidden="true" style={{ scale: on(glow) }} className="absolute left-1/2 top-[38%] size-[min(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#0c37c8aa,#06185a55_55%,transparent)]" />

        <div aria-hidden="true" className="word absolute inset-x-0 top-[4.6rem] text-center text-[49vw] wide:top-[clamp(4.5rem,11svh,7rem)] wide:whitespace-nowrap wide:text-[min(20.9vw,60svh)]">
          <motion.div style={{ x: on(left) }} className="wide:inline-block">
            {word.slice(0, 4).map((l, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{l}</span>)}
          </motion.div>
          <motion.div style={{ x: on(right) }} className="text-[33vw] wide:inline-block wide:text-[length:inherit]">
            {word.slice(4).map((l, i) => <span key={i} style={{ '--i': i + 4 } as CSSProperties}>{l}</span>)}
          </motion.div>
        </div>

        <motion.div style={{ scale: on(scale) }} className="absolute inset-x-0 bottom-[17rem] flex origin-bottom justify-center wide:bottom-0">
          <img
            src="/images/portrait.webp"
            srcSet="/images/portrait-560.webp 560w, /images/portrait.webp 941w"
            sizes="(min-width: 768px) 46rem, 94vw"
            alt="Yao Dominique Koto, en costume bleu"
            width={941}
            height={880}
            fetchPriority="high"
            className="portrait h-auto w-[min(94vw,54svh)] max-w-none drop-shadow-[0_0_38px_#1d55ff66] wide:w-[min(54vw,78svh,46rem)]"
          />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[26rem] bg-linear-to-t from-black from-55% to-transparent wide:h-56 wide:from-10%" />

        <motion.div style={{ opacity: on(texts), y: on(lift) }} className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[84rem] flex-col gap-5 px-5 pb-7 sm:px-8 wide:flex-row wide:items-end wide:justify-between wide:pb-12">
          <div className="wide:max-w-[21rem] lg:max-w-[25rem]">
            <p aria-hidden="true" className="mb-1.5 w-max -rotate-3 font-script text-4xl font-bold wide:text-[2.9rem]">Bonjour, je suis</p>
            <h1 id="hero-title" className="font-display text-[clamp(2.9rem,5.7vw,5.5rem)] uppercase leading-[1.04]">Dominique Koto</h1>
            <p id="hero-description" className="mt-3 text-lg leading-snug text-ice wide:mt-5 wide:text-xl">
              Je crée des agents IA et des automatisations n8n qui prennent en charge vos tâches répétitives.
            </p>
            <ul className="mt-4 flex gap-6 leading-tight text-ice wide:hidden">
              <li className="flex items-center gap-2.5"><CountUp to={projects.length} className="font-display text-4xl leading-none text-white" /> <span>projets<br />à découvrir</span></li>
              <li className="flex items-center gap-2.5"><CountUp to={certTotal} className="font-display text-4xl leading-none text-white" /> <span>certifications<br />vérifiables</span></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 wide:mt-6 wide:gap-3">
              <a id="hero-cta-projects" href="#projects" className="btn btn-primary max-sm:px-3.5 max-[380px]:px-2.5 max-[380px]:text-sm">Voir mes agents</a>
              <a href="#contact" className="btn btn-ghost bg-black/50 max-sm:px-3.5 max-[380px]:px-2.5 max-[380px]:text-sm">Me contacter</a>
            </div>
          </div>
          <ul className="mb-16 hidden w-52 text-lg leading-tight text-ice wide:block lg:w-60">
            <li className="[@media(max-height:760px)]:flex [@media(max-height:760px)]:items-center [@media(max-height:760px)]:gap-4 [@media(max-height:760px)]:text-base [@media(max-height:760px)]:leading-tight"><CountUp to={projects.length} className="mb-1 block font-display text-7xl leading-none text-white [@media(max-height:760px)]:mb-0 [@media(max-height:760px)]:text-5xl" /><span>projets, dont {autos} automatisations et agents IA</span></li>
            <li className="mt-6 [@media(max-height:760px)]:flex [@media(max-height:760px)]:items-center [@media(max-height:760px)]:gap-4 [@media(max-height:760px)]:text-base [@media(max-height:760px)]:leading-tight [@media(max-height:760px)]:mt-4"><CountUp to={certTotal} className="mb-1 block font-display text-7xl leading-none text-white [@media(max-height:760px)]:mb-0 [@media(max-height:760px)]:text-5xl" /><span>certifications, dont {certifications.length} de n8n Academy</span></li>
            <li className="mt-5"><a id="hero-cta-cv" href={personalInfo.cvUrl} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-2"><Download size={18} /> Télécharger mon CV</a></li>
          </ul>
        </motion.div>
        <motion.div aria-hidden="true" style={{ opacity: still ? 0 : shade }} className="pointer-events-none absolute inset-0 bg-black" />
      </div>
    </section>
  );
}
