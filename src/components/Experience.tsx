import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, Award, Calendar, Building, ChevronRight, UserCheck } from 'lucide-react';
import { experiences, education, certifications, resources } from '../data';

type TabType = 'experiences' | 'education' | 'certifications';

export default function Experience() {
  const [activeTab, setActiveTab] = useState<TabType>('experiences');

  const tabItems = [
    { id: 'experiences', name: 'Expériences', icon: <Briefcase size={16} /> },
    { id: 'education', name: 'Formation', icon: <GraduationCap size={16} /> },
    { id: 'certifications', name: 'Certifications', icon: <Award size={16} /> },
  ];

  return (
    <section
      id="experience"
      className="py-24 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="experience-heading" className="text-3xl font-sans font-bold text-zinc-900 dark:text-white tracking-tight">
            Mon Parcours Professionnel & Académique
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Découvrez mes expériences de terrain, mes études supérieures ainsi que mes certifications accréditées.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center mb-12 p-1.5 rounded-xl bg-zinc-200/50 dark:bg-zinc-800/50 max-w-md mx-auto border border-zinc-300/20 dark:border-zinc-700/20">
          {tabItems.map((tab) => (
            <button
              id={`tab-btn-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 w-full justify-center relative ${
                activeTab === tab.id
                  ? 'text-zinc-900 dark:text-white font-bold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-tab-indicator"
                  className="absolute inset-0 bg-white dark:bg-zinc-900 rounded-lg shadow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center space-x-2">
                {tab.icon}
                <span>{tab.name}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Content Display Panels */}
        <div id="timeline-panel" className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'experiences' && (
              <motion.div
                key="experiences"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                {experiences.map((exp, idx) => (
                  <div
                    id={`experience-item-${exp.id}`}
                    key={exp.id}
                    className="relative pl-8 sm:pl-10 before:absolute before:left-3.5 before:top-2 before:bottom-0 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800 last:before:hidden group"
                  >
                    {/* Circle marker on timeline */}
                    <div className="absolute left-0 top-1.5 w-7.5 h-7.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:border-blue-500 transition-colors">
                      <Briefcase size={12} />
                    </div>

                    <div className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/40 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-lg font-bold font-sans text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex items-center space-x-2 text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                            <Building size={14} />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                        </div>
                        <div className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold bg-blue-500/10 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-full self-start sm:self-center">
                          <Calendar size={12} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Detail list bullets */}
                      <ul className="space-y-2 mb-5">
                        {exp.description.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start space-x-2">
                            <ChevronRight size={14} className="mt-1 text-blue-500 dark:text-blue-400 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills badge line */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100 dark:border-zinc-800/60">
                        {exp.skills.map((skill, skillIdx) => (
                          <span
                            key={skillIdx}
                            className="px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {/* References Card */}
                <div className="mt-12 p-6 rounded-2xl border border-blue-500/10 dark:border-blue-400/10 bg-blue-500/[0.02] dark:bg-blue-400/[0.01]">
                  <div className="flex items-center space-x-2.5 mb-4 text-blue-700 dark:text-blue-400">
                    <UserCheck size={18} />
                    <h4 className="text-sm font-bold font-sans uppercase tracking-wider">
                      Personne de Référence / Recommandation
                    </h4>
                  </div>
                  {resources.map((res, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">{res.name}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{res.role} — <strong className="font-medium text-zinc-700 dark:text-zinc-300">{res.company}</strong></p>
                      <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 mt-1">Téléphone : {res.phone}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'education' && (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                {education.map((edu, idx) => (
                  <div
                    id={`education-item-${edu.id}`}
                    key={edu.id}
                    className="relative pl-8 sm:pl-10 before:absolute before:left-3.5 before:top-2 before:bottom-0 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800 last:before:hidden group"
                  >
                    <div className="absolute left-0 top-1.5 w-7.5 h-7.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:border-blue-500 transition-colors">
                      <GraduationCap size={12} />
                    </div>

                    <div className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/40 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-lg font-bold font-sans text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {edu.degree}
                          </h3>
                          <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">
                            {edu.school}
                          </p>
                        </div>
                        <div className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-full self-start sm:self-center">
                          <Calendar size={12} />
                          <span>{edu.period}</span>
                        </div>
                      </div>
                      {edu.details && (
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'certifications' && (
              <motion.div
                key="certifications"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {certifications.map((cert) => (
                  <div
                    id={`cert-item-${cert.id}`}
                    key={cert.id}
                    className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/40 hover:shadow-md hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                        <Award size={18} />
                      </div>
                      <h3 className="text-base font-bold font-sans text-zinc-900 dark:text-white mb-1.5 leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans">
                        Délivré par <strong>{cert.issuer}</strong>
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between text-xs">
                      <span className="font-mono font-medium text-zinc-500 dark:text-zinc-400">
                        {cert.date}
                      </span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400 group-hover:underline cursor-pointer">
                        Vérifiée
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
