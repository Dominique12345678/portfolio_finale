import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Linkedin, Github, ExternalLink, MapPin, Check } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const contactDetails = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      value: 'Yao Dominique Koto',
      href: personalInfo.linkedin,
      icon: <Linkedin size={24} className="text-blue-600 dark:text-blue-400" />,
      actionText: 'Se connecter',
      colorClass: 'hover:border-blue-500/50 hover:shadow-blue-500/5 dark:hover:shadow-blue-400/5'
    },
    {
      id: 'github',
      name: 'GitHub',
      value: 'Dominique12345678',
      href: personalInfo.github,
      icon: <Github size={24} className="text-zinc-900 dark:text-zinc-100" />,
      actionText: 'Voir le profil',
      colorClass: 'hover:border-zinc-500/50 hover:shadow-zinc-500/5 dark:hover:shadow-zinc-400/5'
    },
    {
      id: 'email',
      name: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail size={24} className="text-red-500 dark:text-red-400" />,
      actionText: 'Envoyer un message',
      colorClass: 'hover:border-red-500/50 hover:shadow-red-500/5 dark:hover:shadow-red-400/5'
    },
    {
      id: 'phone',
      name: 'Téléphone',
      value: personalInfo.phone,
      href: `tel:+22891696923`, // Use first primary phone for direct tel action
      icon: <Phone size={24} className="text-emerald-500 dark:text-emerald-400" />,
      actionText: 'Appeler',
      colorClass: 'hover:border-emerald-500/50 hover:shadow-emerald-500/5 dark:hover:shadow-emerald-400/5'
    }
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="contact-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Me Contacter & Collaborer
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Vous avez un projet en tête ou une proposition de collaboration ? N'hésitez pas à me joindre via mes coordonnées ci-dessous.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Presentation & Commitments */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/50 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-white">
                Travaillons ensemble !
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                Je suis disponible pour étudier vos opportunités de stage, d'emploi ou de projets en freelance. Mon objectif est de concevoir des solutions performantes répondant exactement à vos besoins.
              </p>

              {/* Commitments list */}
              <div className="space-y-3.5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                {[
                  "Réponse garantie sous 24-48h",
                  "Étude rigoureuse de vos processus",
                  "Solutions fiables et sur-mesure",
                  "Localisation : Lomé, Togo (Disponible à distance)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                      <Check size={12} />
                    </div>
                    <span className="text-zinc-700 dark:text-zinc-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location card */}
            <div className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/50 flex items-center space-x-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs text-zinc-400">Localisation</p>
                <p className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">{personalInfo.address}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Clickable Modern Contact Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactDetails.map((contact, index) => (
                <motion.a
                  key={contact.id}
                  id={`contact-link-${contact.id}`}
                  href={contact.href}
                  target={contact.id !== 'phone' && contact.id !== 'email' ? '_blank' : undefined}
                  rel={contact.id !== 'phone' && contact.id !== 'email' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`group p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/50 flex flex-col justify-between min-h-[160px] shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer ${contact.colorClass}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 group-hover:scale-110 transition-transform duration-300">
                      {contact.icon}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 text-zinc-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-all duration-300">
                      <ExternalLink size={16} />
                    </div>
                  </div>

                  <div className="mt-4 space-y-1">
                    <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{contact.name}</p>
                    <p className="font-bold text-zinc-800 dark:text-zinc-100 text-sm break-all font-sans">
                      {contact.value}
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-medium pt-1 inline-flex items-center space-x-1">
                      <span>{contact.actionText}</span>
                      <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
