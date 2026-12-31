import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { sections, useCurrentSection } from '../sections';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = useCurrentSection();

  useEffect(() => {
    const update = () => setScrolled(scrollY > 40);
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, []);

  return (
    <header id="main-nav" className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'bg-black/90 backdrop-blur' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between px-5 sm:px-8">
        <a id="nav-logo" href="#home" className="flex min-h-11 items-center gap-3 font-display text-xl uppercase"><img src="/images/logo.webp" alt="" width={44} height={44} className="size-11 rounded-full" />Dominique Koto</a>
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} aria-current={current === i ? 'location' : undefined} className={`flex min-h-11 items-center rounded px-3.5 font-semibold transition-colors hover:text-white ${current === i ? 'text-spark' : 'text-ice'}`}>{l.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button id="menu-toggle-mobile" onClick={() => setOpen(!open)} className="grid size-11 place-items-center md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Navigation mobile" className="border-t border-line px-5 pb-6 pt-2 md:hidden">
          {sections.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 font-display text-2xl">{l.name}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
