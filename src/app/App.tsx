import { useState } from 'react';
import { motion, useScroll } from 'motion/react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <Navigation activeSection={activeSection} />

      <main className="relative z-10">
        <Hero setActiveSection={setActiveSection} />
        <Experience setActiveSection={setActiveSection} />
        <Skills setActiveSection={setActiveSection} />
        <FeaturedProject setActiveSection={setActiveSection} />
        <Projects setActiveSection={setActiveSection} />
        <Contact setActiveSection={setActiveSection} />
      </main>

      <motion.div
        className="fixed bottom-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
