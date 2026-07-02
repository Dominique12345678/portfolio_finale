import { motion } from 'motion/react';
import { ArrowRight, FileText, Cpu, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const handlePrintCV = () => {
    // Elegant function that opens window print, which works wonderfully
    // to print the portfolio as a resume, or we trigger a beautifully
    // constructed print styling.
    window.print();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300"
    >
      {/* Decorative Vercel-like Background grid & soft ambient glows */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      {/* Radial soft ambient blue glow behind the title */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          id="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Availability Status Badge */}
          <motion.div
            id="status-badge"
            variants={itemVariants}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-400/10 border border-blue-500/20 dark:border-blue-400/20 text-blue-700 dark:text-blue-400 text-xs font-mono font-medium mb-6 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Disponible pour opportunités / Lomé, Togo</span>
          </motion.div>

          {/* Main Display Title */}
          <motion.h1
            id="hero-title"
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-sans font-bold text-zinc-900 dark:text-white tracking-tight leading-tight sm:leading-none max-w-3xl"
          >
            Concevoir des applications web et{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
              automatiser l'avenir
            </span>
          </motion.h1>

          {/* Subtitle / Role Description */}
          <motion.p
            id="hero-description"
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-sans"
          >
            Je suis <strong className="text-zinc-900 dark:text-white font-semibold">{personalInfo.name}</strong>. 
            Je combine développement web robuste (Python, PHP, React) et solutions d'automatisation avancées (n8n, Botpress) pour propulser l'efficacité de vos projets.
          </motion.p>

          {/* Primary & Secondary Call to Actions */}
          <motion.div
            id="hero-actions"
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a
              id="hero-cta-contact"
              href="#contact"
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-zinc-900 hover:bg-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white text-white font-medium text-sm transition-all duration-300 shadow-lg shadow-zinc-900/10 dark:shadow-none"
            >
              <span>Me contacter</span>
              <ArrowRight size={16} />
            </a>
            
            <button
              id="hero-cta-cv"
              onClick={handlePrintCV}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-medium text-sm transition-all duration-300 border border-zinc-200 dark:border-zinc-800"
            >
              <FileText size={16} />
              <span>Télécharger mon CV / Imprimer</span>
            </button>
          </motion.div>

          {/* High-End Visual Key Highlights */}
          <motion.div
            id="hero-highlights"
            variants={itemVariants}
            className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl"
          >
            {[
              { label: "100% Automatisé", detail: "Systèmes de veille & n8n" },
              { label: "Fullstack & CMS", detail: "Django, Laravel, WP" },
              { label: "IA & Chatbots", detail: "Intégration Botpress" },
              { label: "Analyse Pro", detail: "Power BI & Excel" }
            ].map((stat, i) => (
              <div
                id={`hero-stat-${i}`}
                key={i}
                className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col items-center justify-center text-center shadow-sm backdrop-blur-sm"
              >
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
                  {stat.label}
                </span>
                <span className="mt-1 text-sm font-sans font-medium text-zinc-800 dark:text-zinc-200">
                  {stat.detail}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
