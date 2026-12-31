import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import RunLine from './components/RunLine';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-canvas font-sans text-ink">
        <a href="#projects" className="btn btn-primary fixed left-4 top-2 z-50 -translate-y-20 focus:translate-y-0">
          Aller aux projets
        </a>
        <Navbar />
        <RunLine />
        <main>
          <Hero />
          <Projects />
          <Services />
          <Certifications />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <ChatBot />
      </div>
    </MotionConfig>
  );
}
