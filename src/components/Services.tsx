import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { services } from '../data';

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
    },
  };

  // Helper to dynamically render Lucide Icons by string name
  const renderIcon = (name: string, size = 24) => {
    // Falls back to Cpu if not found
    const IconComponent = (Icons as any)[name] || Icons.Cpu;
    return <IconComponent size={size} />;
  };

  return (
    <section
      id="services"
      className="py-24 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="services-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Mes Services & Solutions
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            J'accompagne les entreprises et porteurs de projets dans leur transition numérique grâce à des solutions techniques optimisées et automatisées.
          </p>
        </div>

        {/* Services Bento Grid */}
        <motion.div
          id="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((srv) => (
            <motion.div
              id={`service-card-${srv.id}`}
              key={srv.id}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-8 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 shadow-sm"
            >
              {/* Header Info */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  {renderIcon(srv.iconName, 22)}
                </div>
                <h3 className="text-lg font-bold font-sans text-zinc-800 dark:text-white">
                  {srv.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 font-sans">
                {srv.description}
              </p>

              {/* Sub features list */}
              <div className="space-y-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/60">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Prestations incluses
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-400 font-sans">
                  {srv.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-1.5 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
