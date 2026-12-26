import { motion } from 'motion/react';
import { Cpu, Code2, Database, LayoutTemplate, MessageSquareCode, FileSpreadsheet } from 'lucide-react';

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
    },
  };

  const skillCategories = [
    {
      title: "Automatisation & IA",
      icon: <Cpu size={18} className="text-blue-600 dark:text-blue-400" />,
      skills: [
        { name: "n8n (Workflows avancés)", level: 90 },
        { name: "Agents intelligents autonomes", level: 85 },
        { name: "Intégration d'APIs (REST/Webhooks)", level: 90 },
        { name: "Ingénierie de Prompts & LLMs", level: 80 }
      ]
    },
    {
      title: "Chatbots Conversationnels",
      icon: <MessageSquareCode size={18} className="text-indigo-600 dark:text-indigo-400" />,
      skills: [
        { name: "Botpress Cloud", level: 85 },
        { name: "WhatsApp Cloud API", level: 80 },
        { name: "NLU (Natural Language)", level: 85 },
        { name: "Web Chat integrations", level: 90 }
      ]
    },
    {
      title: "Langages de Programmation",
      icon: <Code2 size={18} className="text-emerald-600 dark:text-emerald-400" />,
      skills: [
        { name: "Python (Scripting & Pandas)", level: 85 },
        { name: "PHP", level: 80 },
        { name: "SQL (MySQL, PostgreSQL)", level: 85 },
        { name: "JavaScript / TypeScript", level: 80 },
        { name: "Java", level: 70 },
        { name: "HTML5 & CSS3 (Tailwind)", level: 90 }
      ]
    },
    {
      title: "Bibliothèques & CMS",
      icon: <LayoutTemplate size={18} className="text-purple-600 dark:text-purple-400" />,
      skills: [
        { name: "WordPress (Sur-mesure)", level: 90 },
        { name: "Django (Python)", level: 80 },
        { name: "Laravel (PHP)", level: 75 },
        { name: "React (Vite)", level: 75 }
      ]
    },
    {
      title: "Analyse de Données",
      icon: <FileSpreadsheet size={18} className="text-amber-600 dark:text-amber-400" />,
      skills: [
        { name: "Microsoft Excel (Avancé)", level: 95 },
        { name: "Power BI (Visualisation)", level: 85 },
        { name: "Nettoyage ETL / Pandas", level: 80 },
        { name: "Reporting décisionnel", level: 85 }
      ]
    }
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="skills-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Compétences Techniques
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Voici un aperçu de mon expertise technologique, de la programmation d'API à l'orchestration de flux d'intelligence artificielle.
          </p>
        </div>

        {/* Skills List Grid */}
        <motion.div
          id="skills-categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              id={`skill-cat-${catIdx}`}
              key={catIdx}
              variants={itemVariants}
              className="p-6 sm:p-8 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/50 bg-zinc-50/80 dark:bg-zinc-900/20 backdrop-blur-sm"
            >
              {/* Category Title Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  {category.icon}
                </div>
                <h3 className="text-base font-bold font-sans text-zinc-800 dark:text-zinc-200 uppercase tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Progress Bars List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300 font-sans">
                        {skill.name}
                      </span>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    {/* Outer Progress bar */}
                    <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-blue-600 dark:bg-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
