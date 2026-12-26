import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

const links = [
  { name: 'Projets', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Parcours', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    // La section qui croise le milieu de l'écran est la section courante.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const href = `#${e.target.id}`;
        setCurrent((c) => (e.isIntersecting ? href : c === href ? '' : c));
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    links.forEach((l) => {
      const section = document.querySelector(l.href);
      if (section) io.observe(section);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header id="main-nav" className="sticky top-0 z-40 bg-petrol text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a id="nav-logo" href="#home" className="flex min-h-11 items-center font-display text-lg font-bold">
          Dominique Koto
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={current === l.href ? 'location' : undefined}
                    className={`relative flex min-h-11 items-center rounded-md px-3.5 font-medium transition-colors after:absolute after:inset-x-3.5 after:bottom-1 after:h-[3px] after:rounded after:bg-mango after:transition-transform hover:bg-white/10 hover:text-white ${
                      current === l.href ? 'text-white' : 'text-mist after:scale-x-0'
                    }`}
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            id="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            className="grid size-11 place-items-center rounded-md text-mist hover:bg-white/10 hover:text-white"
            aria-label={darkMode ? 'Passer au thème clair' : 'Passer au thème sombre'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            id="menu-toggle-mobile"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-md hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Navigation mobile" className="border-t border-white/15 px-3 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={current === l.href ? 'location' : undefined} className={`block rounded-md px-3 py-3 text-lg font-medium hover:bg-white/10 ${current === l.href ? 'text-mango' : ''}`}>
              {l.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
