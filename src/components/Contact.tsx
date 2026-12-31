import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data';

const phones = [
  { label: '+228 91 69 69 23', href: 'tel:+22891696923' },
  { label: '+228 97 26 68 10', href: 'tel:+22897266810' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="bg-linear-to-b from-black to-royal py-24 text-white md:py-36">
      <div className="mx-auto grid max-w-[76rem] gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h2 id="contact-heading" className="title">
            Quelle tâche voulez-vous automatiser ?
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ice">
            Décrivez-la en deux phrases, je réponds sous 24 à 48 heures. Je travaille à distance, depuis {personalInfo.address}.
          </p>
        </div>
        <div className="space-y-6 self-end">
          <div>
            <p className="break-all text-xl font-bold sm:text-2xl">{personalInfo.email}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a id="contact-link-email" href={`mailto:${personalInfo.email}`} className="btn btn-primary">
                <Mail size={18} /> Écrire un e-mail
              </a>
              <button onClick={copy} className="btn border border-white/35 hover:border-white hover:bg-white/10">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span aria-live="polite">{copied ? 'Adresse copiée' : "Copier l'adresse"}</span>
              </button>
            </div>
          </div>
          <ul className="divide-y divide-white/20 border-y border-white/20">
            {phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex min-h-12 items-center gap-3 font-medium hover:text-spark"><Phone size={18} /> {p.label}</a>
              </li>
            ))}
            <li>
              <a id="contact-link-linkedin" href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-3 font-medium hover:text-spark"><Linkedin size={18} /> LinkedIn</a>
            </li>
            <li>
              <a id="contact-link-github" href={personalInfo.github} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-3 font-medium hover:text-spark"><Github size={18} /> GitHub</a>
            </li>
            <li>
              <a href={personalInfo.cvUrl} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-3 font-medium hover:text-spark"><FileText size={18} /> Mon CV</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
