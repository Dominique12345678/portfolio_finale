import { useEffect, useState } from 'react';

export const sections = [
  { name: 'Projets', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Certificats', href: '#certifications' },
  { name: 'Parcours', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

/** Index de la section qui croise le milieu de l'écran, -1 en haut de page. */
export function useCurrentSection() {
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    const update = () => {
      const mid = innerHeight * 0.5;
      let found = -1;
      sections.forEach((s, i) => {
        const el = document.querySelector(s.href);
        if (el && el.getBoundingClientRect().top <= mid) found = i;
      });
      setCurrent(found);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  return current;
}
