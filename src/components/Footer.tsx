import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer-section" className="bg-petrol-deep text-mist">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pb-24 pt-6 sm:px-8 md:pb-6 md:pr-56 xl:pr-8">
        <p>© {new Date().getFullYear()} Yao Dominique Koto</p>
        <a href="#home" className="flex min-h-11 items-center gap-2 font-medium hover:text-white">
          Haut de page <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
