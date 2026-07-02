import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer-section"
      className="py-12 bg-zinc-900 text-zinc-400 border-t border-zinc-800 font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800">
          {/* Brand logo */}
          <div className="flex items-center space-x-2 text-white font-mono font-bold text-base">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Terminal size={14} />
            </div>
            <span>
              DYK<span className="text-blue-500">.dev</span>
            </span>
          </div>

          {/* Quick links info */}
          <p className="text-xs text-zinc-500 text-center md:text-left max-w-md">
            Développeur Web & Concepteur d'agents intelligents autonomes et chatbots. Propulsé par l'innovation technique et la résolution intelligente de problèmes.
          </p>

          {/* Social Icons links */}
          <div className="flex items-center space-x-3">
            <a
              id="footer-social-github"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-zinc-800 hover:bg-blue-600 hover:text-white text-zinc-300 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={15} />
            </a>
            <a
              id="footer-social-linkedin"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-zinc-800 hover:bg-blue-600 hover:text-white text-zinc-300 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={15} />
            </a>
            <a
              id="footer-social-email"
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg bg-zinc-800 hover:bg-blue-600 hover:text-white text-zinc-300 transition-colors"
              aria-label="Send Email"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        {/* Copyright info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} KOTO Yao Dominique. Tous droits réservés.</p>
          <p className="flex items-center space-x-1">
            <span>Conçu avec</span>
            <Heart size={10} className="text-red-500 fill-red-500" />
            <span>pour le Web Moderne & l'Efficacité.</span>
          </p>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            id="back-to-top-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-blue-600 hover:border-blue-600 text-white shadow-xl cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
