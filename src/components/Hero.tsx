import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  FileText, 
  Cpu, 
  Database, 
  Terminal, 
  TrendingUp, 
  Layers, 
  Zap,
  Globe,
  Github,
  Figma,
  Brush,
  Code,
  Package,
  Server
} from 'lucide-react';
import { personalInfo } from '../data';

interface TechBadge {
  name: string;
  icon: React.ReactNode;
  positionClass: string;
  colorClass: string;
  glowColor: string;
  floatDelay: number;
  floatDuration: number;
}

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = [
    'Automation Developer',
    'Data Science Specialist',
    'Generative AI Architect',
    'Fullstack Web Engineer'
  ];

  // Typing speed configuration
  const typingSpeed = isDeleting ? 40 : 80;
  const wordPause = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      if (typedText !== currentWord) {
        timer = setTimeout(() => {
          setTypedText(currentWord.substring(0, typedText.length + 1));
        }, typingSpeed);
      } else {
        // Pause at the end of the word
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, wordPause);
      }
    } else {
      if (typedText !== '') {
        timer = setTimeout(() => {
          setTypedText(currentWord.substring(0, typedText.length - 1));
        }, typingSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex]);

  // Handle portrait image fallback if /images/profil.png doesn't exist yet
  const [imageSrc, setImageSrc] = useState('/images/profil.png');
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      setImageSrc(personalInfo.avatar); // Fallback to high-quality unsplash professional developer mockup
    }
  };

  const handleViewCV = () => {
    // Opens the uploaded CV PDF in the dedicated cv folder, or falls back to print
    window.open('/cv/cv.pdf', '_blank') || window.print();
  };

  // Orbital/Floating badges configuration based precisely on the uploaded image
  const techBadges: TechBadge[] = [
    {
      name: 'Python & Machine Learning',
      icon: <Terminal size={16} className="stroke-[2.5]" />,
      positionClass: 'left-[-12%] top-[40%]',
      colorClass: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30 hover:border-yellow-400',
      glowColor: 'shadow-yellow-500/10',
      floatDelay: 0,
      floatDuration: 5
    },
    {
      name: 'PHP Backend',
      icon: <Globe size={16} className="stroke-[2.5]" />,
      positionClass: 'left-[10%] top-[-8%]',
      colorClass: 'text-purple-400 bg-purple-500/10 border-purple-500/30 hover:border-purple-400',
      glowColor: 'shadow-purple-500/10',
      floatDelay: 1,
      floatDuration: 6
    },
    {
      name: 'Django',
      icon: <Layers size={16} className="stroke-[2.5]" />,
      positionClass: 'right-[-8%] top-[12%]',
      colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400',
      glowColor: 'shadow-emerald-500/10',
      floatDelay: 0.5,
      floatDuration: 5.5
    },
    {
      name: 'Laravel',
      icon: <Server size={16} className="stroke-[2.5]" />,
      positionClass: 'left-[-10%] bottom-[15%]',
      colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/30 hover:border-rose-400',
      glowColor: 'shadow-rose-500/10',
      floatDelay: 1.5,
      floatDuration: 4.8
    },
    {
      name: 'Docker Containers',
      icon: <Package size={16} className="stroke-[2.5]" />,
      positionClass: 'bottom-[-8%] left-[25%]',
      colorClass: 'text-sky-400 bg-sky-500/10 border-sky-500/30 hover:border-sky-400',
      glowColor: 'shadow-sky-500/10',
      floatDelay: 2,
      floatDuration: 5.2
    },
    {
      name: 'Power BI Analytics',
      icon: <TrendingUp size={16} className="stroke-[2.5]" />,
      positionClass: 'top-[-10%] right-[25%]',
      colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/30 hover:border-amber-400',
      glowColor: 'shadow-amber-500/10',
      floatDelay: 0.8,
      floatDuration: 6.2
    },
    {
      name: 'HTML5 Semantic',
      icon: <Code size={16} className="stroke-[2.5]" />,
      positionClass: 'right-[-12%] bottom-[25%]',
      colorClass: 'text-orange-400 bg-orange-500/10 border-orange-500/30 hover:border-orange-400',
      glowColor: 'shadow-orange-500/10',
      floatDelay: 1.2,
      floatDuration: 4.5
    },
    {
      name: 'CSS3 Styling & Tailwind',
      icon: <Brush size={16} className="stroke-[2.5]" />,
      positionClass: 'right-[5%] bottom-[-5%]',
      colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/30 hover:border-blue-400',
      glowColor: 'shadow-blue-500/10',
      floatDelay: 2.2,
      floatDuration: 5.8
    },
    {
      name: 'JavaScript & React',
      icon: <Zap size={16} className="stroke-[2.5]" />,
      positionClass: 'bottom-[-10%] right-[25%]',
      colorClass: 'text-yellow-300 bg-yellow-400/10 border-yellow-400/30 hover:border-yellow-300',
      glowColor: 'shadow-yellow-400/10',
      floatDelay: 1.7,
      floatDuration: 4.9
    },
    {
      name: 'GitHub Version Control',
      icon: <Github size={16} className="stroke-[2.5]" />,
      positionClass: 'right-[-14%] top-[38%]',
      colorClass: 'text-zinc-300 bg-zinc-300/10 border-zinc-500/30 hover:border-zinc-300',
      glowColor: 'shadow-zinc-300/10',
      floatDelay: 0.3,
      floatDuration: 5.4
    },
    {
      name: 'Figma UI/UX Design',
      icon: <Figma size={16} className="stroke-[2.5]" />,
      positionClass: 'right-[-10%] top-[62%]',
      colorClass: 'text-pink-400 bg-pink-500/10 border-pink-500/30 hover:border-pink-400',
      glowColor: 'shadow-pink-500/10',
      floatDelay: 2.5,
      floatDuration: 5.1
    }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 bg-zinc-50 dark:bg-[#090d10] transition-colors duration-500"
    >
      {/* Background Decorative Grid and Ambient Glows */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />
      
      {/* Premium ambient light spot gradients from the uploaded image design */}
      <div className="absolute top-[20%] left-[15%] w-[320px] h-[320px] bg-blue-500/5 dark:bg-blue-500/6 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[15%] w-[380px] h-[380px] bg-indigo-500/5 dark:bg-indigo-500/4 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Left Column: Direct and High Impact Copywriting */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Badge */}
            <motion.div
              id="status-badge"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-500/8 border border-blue-500/15 dark:border-blue-400/10 text-blue-700 dark:text-blue-400 text-[11px] font-mono font-bold tracking-wider backdrop-blur-sm shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>DISPONIBLE • LOMÉ, TOGO</span>
            </motion.div>

            {/* Main Title inspired by the uploaded mockup */}
            <div className="space-y-2">
              <h1
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-[1.1] sm:leading-none"
              >
                Bonjour, je suis{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400 block sm:inline">
                  {personalInfo.name}
                </span>
              </h1>

              {/* Animated Subheading / Typing Effect */}
              <div className="h-8 flex items-center">
                <p className="text-md sm:text-lg font-mono font-bold text-zinc-600 dark:text-zinc-400 flex items-center">
                  <span className="text-blue-600 dark:text-blue-400">
                    {typedText}
                  </span>
                  <span className="animate-pulse bg-blue-500 dark:bg-blue-400 w-[2px] h-[18px] ml-1 inline-block" />
                </p>
              </div>
            </div>

            {/* Descriptive French paragraph exactly as requested in screenshot */}
            <p
              id="hero-description"
              className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-sans"
            >
              Je conçois des solutions performantes et des outils intelligents capables de simplifier les processus et de résoudre des problèmes concrets. À travers mes projets, je vise à allier efficacité, innovation et impact réel.
            </p>

            {/* High-Impact Actions Row matching the image buttons */}
            <div
              id="hero-actions"
              className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto"
            >
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-all duration-300 shadow-lg shadow-blue-600/10 dark:shadow-none cursor-pointer"
              >
                <span>Voir mes projets</span>
                <ArrowRight size={14} className="stroke-[2.5]" />
              </a>
              
              <button
                id="hero-cta-cv-print"
                onClick={handleViewCV}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-white dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-xs transition-all duration-300 border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <FileText size={14} />
                <span>Consulter mon CV</span>
              </button>
            </div>

          </div>

          {/* Right Column: Premium Floating Orbital Portrait */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
            
            {/* Ambient decorative circle matching the orbital aesthetic */}
            <div className="absolute w-[340px] sm:w-[400px] h-[340px] sm:h-[400px] border border-dashed border-zinc-250/20 dark:border-zinc-800/30 rounded-full animate-[spin_120s_linear_infinite] pointer-events-none z-0" />
            <div className="absolute w-[440px] sm:w-[500px] h-[440px] sm:h-[500px] border border-dashed border-zinc-250/10 dark:border-zinc-800/10 rounded-full animate-[spin_180s_linear_infinite_reverse] pointer-events-none z-0" />

            {/* Central Portrait Container */}
            <div className="relative w-[240px] sm:w-[300px] aspect-[4/5] z-10">
              {/* Outer container border and shadow */}
              <div className="absolute -inset-1 bg-gradient-to-b from-blue-500/20 to-cyan-500/10 dark:from-blue-500/15 dark:to-cyan-500/5 rounded-[2rem] blur-sm pointer-events-none" />
              
              <div className="w-full h-full rounded-[2rem] overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100 dark:bg-zinc-950 shadow-2xl relative">
                {/* Developer portrait img with smooth fallback */}
                <img
                  src={imageSrc}
                  alt={personalInfo.name}
                  onError={handleImageError}
                  className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700 ease-out hover:scale-105"
                />
                
                {/* Ambient glow inside the picture frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Orbital technology badges floating around */}
              {techBadges.map((badge, idx) => (
                <motion.div
                  key={idx}
                  className={`absolute ${badge.positionClass} z-20 group`}
                  initial={{ y: 0, x: 0 }}
                  animate={{
                    y: [0, -10, 0],
                    x: [0, 5, 0]
                  }}
                  transition={{
                    duration: badge.floatDuration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: badge.floatDelay
                  }}
                >
                  {/* Badge circular element */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md shadow-md ${badge.colorClass} ${badge.glowColor} cursor-pointer transition-all duration-300 transform group-hover:scale-115 relative z-20`}>
                    {badge.icon}
                  </div>

                  {/* High-end micro tooltip displaying tool name */}
                  <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-200 bg-zinc-900/90 dark:bg-zinc-950/95 text-white text-[9px] font-mono font-bold tracking-tight px-2 py-1 rounded-md border border-zinc-800/80 whitespace-nowrap shadow-xl z-30">
                    {badge.name}
                  </div>
                </motion.div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
