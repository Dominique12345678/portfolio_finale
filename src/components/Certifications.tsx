import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Calendar, ShieldCheck, Search, Eye, X, ChevronRight } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'ds' | 'ai' | 'career'>('all');
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  // Categorize certifications dynamically
  const getCategory = (id: string) => {
    if (id === 'writing-prompts-pro' || id === 'gen-ai-elevate-ds') return 'ai';
    if (id === 'ds-career-guide') return 'career';
    return 'ds';
  };

  const filteredCerts = certifications.filter((cert) => {
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    const certCategory = getCategory(cert.id);
    const matchesCategory = activeCategory === 'all' || certCategory === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', name: 'Toutes' },
    { id: 'ds', name: 'Data Science (IBM)' },
    { id: 'ai', name: 'IA Générative' },
    { id: 'career', name: 'Carrière & Préparation' },
  ] as const;

  return (
    <section
      id="certifications"
      className="py-24 bg-zinc-50/40 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-900/60 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="certifications-heading" className="text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Certifications Professionnelles
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-sans text-sm">
            Retrouvez les certifications académiques et spécialisations techniques que j'ai validées avec succès auprès d'organismes leaders du secteur.
          </p>
        </div>

        {/* Filter and Search Bar Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10 pb-6 border-b border-zinc-200/50 dark:border-zinc-900/50">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                id={`cat-btn-${cat.id}`}
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 dark:shadow-none'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-800/60'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={16} />
            <input
              id="cert-search-input"
              type="text"
              placeholder="Rechercher une certification..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/35 focus:border-blue-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
            />
          </div>
        </div>

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => (
              <motion.div
                id={`cert-card-${cert.id}`}
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.3) }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedCert(cert)}
                className="group flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 hover:shadow-lg hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden cursor-zoom-in"
              >
                <div>
                  {/* Direct Image Render */}
                  {cert.image ? (
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50 mb-4 relative group-hover:scale-[1.01] transition-transform duration-300 flex items-center justify-center p-1">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        className="max-w-full max-h-full object-contain rounded"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center p-4 mb-4">
                      <Award size={32} className="text-zinc-350 dark:text-zinc-700 mb-2" />
                      <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">Image indisponible</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {cert.issuer}
                    </span>
                    <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase">
                      <ShieldCheck size={10} />
                      <span>Vérifié</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold font-sans text-zinc-800 dark:text-zinc-100 mb-1 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2" title={cert.title}>
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-end text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500 select-none">
                    ID: {cert.id.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredCerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-white dark:bg-zinc-900 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl"
          >
            <Award className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700 mb-3" />
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-sans">
              Aucune certification ne correspond à votre recherche.
            </p>
          </motion.div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                id="lightbox-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm cursor-zoom-out"
              />

              {/* Modal Content */}
              <motion.div
                id="lightbox-content"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden max-w-3xl w-full border border-zinc-200 dark:border-zinc-800 shadow-2xl relative z-10 flex flex-col"
              >
                {/* Header */}
                <div className="p-5 border-b border-zinc-150 dark:border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {selectedCert.issuer}
                    </span>
                    <h3 className="text-base font-bold font-sans text-zinc-900 dark:text-white leading-tight">
                      {selectedCert.title}
                    </h3>
                  </div>
                  <button
                    id="close-lightbox"
                    onClick={() => setSelectedCert(null)}
                    className="p-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Certificate Image Body */}
                <div className="bg-zinc-950/5 flex items-center justify-center p-6 min-h-[300px] max-h-[65vh] overflow-y-auto">
                  {selectedCert.image ? (
                    <img
                      id="lightbox-image"
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-[55vh] object-contain rounded-lg shadow-md border border-zinc-200/50 dark:border-zinc-800/50 bg-white"
                    />
                  ) : (
                    <div className="text-center py-20">
                      <Award className="h-16 w-16 text-zinc-300 dark:text-zinc-600 mx-auto mb-4 animate-pulse" />
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Image du certificat non disponible</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-end text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono text-[10px] bg-zinc-200/50 dark:bg-zinc-800 px-2 py-1 rounded text-zinc-600 dark:text-zinc-400">
                    ID : {selectedCert.id.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
