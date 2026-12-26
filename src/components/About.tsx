import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Check, Briefcase, Award, GraduationCap, Gamepad2, Tv, Music, Heart } from 'lucide-react';
import { personalInfo, softSkills, qualities, hobbies } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
    }
  };

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="about-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            À propos de moi
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Découvrez mon profil, mes valeurs et ce qui m'anime au quotidien en tant que développeur et concepteur technique.
          </p>
        </div>

        <motion.div
          id="about-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Photo / Contact cards */}
          <motion.div id="about-col-left" variants={itemVariants} className="lg:col-span-5 space-y-6">
            <div className="relative group overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover grayscale contrast-115 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 right-4 text-white p-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-mono text-xs text-blue-400">@YaoDominiqueKoto</p>
                <p className="font-semibold text-sm">Créativité · Assiduité · Résolution</p>
              </div>
            </div>

            {/* Quick Contact Details Cards */}
            <div className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/50 space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">Coordonnées</h3>
              
              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300">
                  <Phone size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-400">Téléphone</span>
                  <a href="tel:+22891696923" className="hover:text-blue-500 font-medium">{personalInfo.phone}</a>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300">
                  <Mail size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-400">E-mail</span>
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-500 font-medium break-all">{personalInfo.email}</a>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300">
                  <MapPin size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-400">Adresse</span>
                  <span className="font-medium">{personalInfo.address}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative, Soft Skills, Qualities, Langues, Hobbies */}
          <motion.div id="about-col-right" variants={itemVariants} className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-sans text-zinc-800 dark:text-white">
                Mon profil professionnel
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm sm:text-base font-sans">
                {personalInfo.bio}
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm sm:text-base font-sans">
                Actuellement en troisième année de Bachelor en Systèmes d'Information à <strong>Lomé Business School</strong>, j'adore combiner l'ingénierie logicielle classique et les concepts modernes d'intégration logicielle, d'automates d'IA (n8n, Botpress), de scripting et de traitement de données décisionnelles.
              </p>
            </div>

            {/* Soft Skills & Qualities Tab-like Panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Soft Skills Grid */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Qualités & Soft Skills
                </h4>
                <div className="space-y-2">
                  {softSkills.slice(0, 5).map((skill, index) => (
                    <div key={index} className="flex items-start space-x-2.5">
                      <div className="mt-1 w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <Check size={10} />
                      </div>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Qualities & Languages */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Atouts Majeurs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {qualities.map((quality, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/40 dark:border-zinc-800/40 text-zinc-800 dark:text-zinc-300"
                      >
                        {quality}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Langues maîtrisées
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">Français</span>
                      <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">Excellent</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">Anglais</span>
                      <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-200/50 dark:bg-zinc-800 px-2 py-0.5 rounded">Débutant / Intermédiaire</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hobbies / Loisirs Row */}
            <div className="pt-6 border-t border-zinc-100 dark:border-zinc-900 space-y-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center space-x-1.5">
                <Heart size={12} className="text-pink-500 fill-pink-500" />
                <span>Loisirs & Centres d'Intérêt</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {hobbies.map((hobby, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center space-x-2.5 hover:border-blue-500/30 transition-colors"
                  >
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 font-mono">
                      {hobby.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
