import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Projects, { type ProjectFilter } from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('theme') === 'dark');
  const [filter, setFilter] = useState<ProjectFilter>('all');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas font-sans text-ink">
      <a href="#projects" className="btn btn-primary fixed left-4 top-2 z-50 -translate-y-20 focus:translate-y-0">
        Aller aux projets
      </a>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero onPick={setFilter} />
        <Projects filter={filter} setFilter={setFilter} />
        <Certifications />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
