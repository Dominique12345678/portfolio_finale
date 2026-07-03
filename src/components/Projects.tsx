import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, ArrowRight, X, AlertCircle, CheckCircle, FlameKindling } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'automation', label: 'Automatisations n8n & IA' },
    { id: 'powerbi', label: 'Tableaux de bord Power BI' },
    { id: 'web', label: 'Développement Web' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="projects-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Projets & Réalisations
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Découvrez une sélection de projets concrets alliant programmation, intelligence artificielle et automatisation de processus.
          </p>
        </div>

        {/* Categories Filter list */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`project-filter-${cat.id}`}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-sans border transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-600/10'
                  : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          id="projects-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                id={`project-card-${proj.id}`}
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/30 hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setActiveProject(proj)}
              >
                {/* Image & category badge overlay */}
                <div 
                  className="relative overflow-hidden aspect-video bg-zinc-100 dark:bg-zinc-800"
                  onClick={(e) => {
                    if (proj.category === 'powerbi' && proj.embedUrl) {
                      e.stopPropagation();
                    }
                  }}
                >
                  {proj.category === 'powerbi' && proj.embedUrl ? (
                    <iframe
                      title={proj.title}
                      src={proj.embedUrl}
                      className="w-full h-full border-0"
                      allowFullScreen={true}
                      loading="lazy"
                    />
                  ) : (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-900/80 backdrop-blur-md text-white border border-white/10">
                      {proj.category === 'web' ? 'Web' : proj.category === 'powerbi' ? 'Power BI' : 'Automatisation'}
                    </span>
                  </div>
                </div>

                {/* Info and action button */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {proj.title}
                    </h3>
                    {proj.category === 'powerbi' && (
                      <div className="flex items-start space-x-1.5 text-[11px] font-sans font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5 rounded-lg">
                        <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                        <span>Compte professionnel/scolaire Power BI requis pour visualiser.</span>
                      </div>
                    )}
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  {/* Badges and detailed action */}
                  <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/50 flex flex-col gap-4">
                    {/* Technology tags */}
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/20 dark:border-zinc-700/20"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.technologies.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-400">
                          +{proj.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-auto gap-2 flex-wrap">
                      <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
                        <span>Voir plus de détails</span>
                        <ArrowRight size={14} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {proj.id === 'web5' && proj.demo && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center space-x-1 text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-semibold border border-emerald-500/20 dark:border-emerald-500/30 rounded-lg px-2.5 py-1 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-sm"
                          >
                            <ExternalLink size={13} />
                            <span>Consulter le site</span>
                          </a>
                        )}

                        {proj.github && proj.category !== 'automation' && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center space-x-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors font-medium border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 bg-white dark:bg-zinc-900 shadow-sm"
                          >
                            <Github size={13} />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Deep Case Study Modal Detail with Glassmorphism */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backrop blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
                onClick={() => setActiveProject(null)}
              />

              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl z-10"
              >
                {/* Top close button */}
                <button
                  id="close-modal-btn"
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 transition-colors z-20"
                >
                  <X size={16} />
                </button>

                {/* Main Image/Iframe Header */}
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-800">
                  {activeProject.category === 'powerbi' && activeProject.embedUrl ? (
                    <iframe
                      title={activeProject.title}
                      src={activeProject.embedUrl}
                      className="w-full h-full border-0"
                      allowFullScreen={true}
                      loading="lazy"
                    />
                  ) : (
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-600/90 text-white border border-blue-400/20 mb-3 inline-block">
                      {activeProject.category === 'web' ? 'Web' : activeProject.category === 'powerbi' ? 'Power BI' : 'Automatisation'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans">
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                 {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {activeProject.category === 'powerbi' && (
                    <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400">
                      <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                      <div className="text-xs font-sans space-y-1">
                        <p className="font-semibold">Compte Power BI requis</p>
                        <p className="text-amber-700/90 dark:text-amber-400/80 leading-relaxed">
                          Pour interagir avec ce tableau de bord interactif en direct, vous devez posséder un compte professionnel ou d'établissement Power BI (Microsoft) et être connecté.
                        </p>
                      </div>
                    </div>
                  )}
                  {/* Summary Description */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Présentation</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                      {activeProject.longDescription || activeProject.description}
                    </p>
                  </div>

                  {/* Steps / Architecture flow */}
                  {activeProject.steps && activeProject.steps.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Architecture & Fonctionnement</h4>
                      <div className="space-y-3">
                        {activeProject.steps.map((step, idx) => {
                          const parts = step.split(' : ');
                          const title = parts.length > 1 ? parts[0] : '';
                          const text = parts.length > 1 ? parts.slice(1).join(' : ') : step;
                          return (
                            <div key={idx} className="flex gap-3">
                              <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[10px] font-bold text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50">
                                {idx + 1}
                              </span>
                              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                                {title && <strong className="text-zinc-800 dark:text-zinc-200">{title} : </strong>}
                                {text}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Impacts & Business Benefits */}
                  {activeProject.impacts && activeProject.impacts.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Impact pour les entreprises</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeProject.impacts.map((imp, idx) => {
                          const cleanImp = imp.replace(/^[✓\-•\s]+/, '').trim();
                          return (
                            <div key={idx} className="flex items-start space-x-2 p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                              <span className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5">✓</span>
                              <span className="text-xs text-zinc-600 dark:text-zinc-300 font-sans leading-relaxed">
                                {cleanImp}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Technical Badges */}
                  <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-md text-xs font-mono font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200/40 dark:border-zinc-700/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenges & Solutions Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="p-4 rounded-xl bg-amber-500/[0.02] border border-amber-500/10 space-y-2">
                      <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-400">
                        <AlertCircle size={16} />
                        <h5 className="text-xs font-bold font-sans uppercase tracking-wider">Difficulté rencontrée</h5>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                        {activeProject.difficulty}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-500/[0.02] border border-emerald-500/10 space-y-2">
                      <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle size={16} />
                        <h5 className="text-xs font-bold font-sans uppercase tracking-wider">Solution apportée</h5>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Live Power BI Embed Option */}
                  {activeProject.category !== 'powerbi' && activeProject.embedUrl && (
                    <div className="space-y-3 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                      <div className="flex items-center justify-between">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Rapport Power BI interactif</h4>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          Interactif / Temps Réel
                        </span>
                      </div>
                      <div className="w-full aspect-video rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 shadow-inner">
                        <iframe
                          title={activeProject.title}
                          src={activeProject.embedUrl}
                          className="w-full h-full border-0"
                          allowFullScreen={true}
                          loading="lazy"
                        />
                      </div>
                      <p className="text-[10px] font-mono text-zinc-400 text-center">
                        💡 Utilisez les filtres et les boutons du rapport ci-dessus pour explorer les données en temps réel.
                      </p>
                    </div>
                  )}

                  {/* External Links */}
                  <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-3">
                    {activeProject.github && activeProject.category !== 'automation' && (
                      <a
                        id="modal-link-github"
                        href={activeProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 w-full sm:w-auto rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold font-sans transition-colors border border-zinc-200/40 dark:border-zinc-700/40"
                      >
                        <Github size={14} />
                        <span>Consulter le code</span>
                      </a>
                    )}
                    {activeProject.id === 'web5' && activeProject.demo && (
                      <a
                        id="modal-link-coco-site"
                        href={activeProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 w-full sm:w-auto rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold font-sans transition-colors shadow-sm shadow-emerald-600/10"
                      >
                        <ExternalLink size={14} />
                        <span>Consulter le site</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
