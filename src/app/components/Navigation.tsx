import { motion } from 'motion/react';
import { Github, Linkedin, Download } from 'lucide-react';
import resumeFile from '../../imports/Sumita.V.Shetty_Resume_.pdf';

interface NavigationProps {
  activeSection: string;
}

export default function Navigation({ activeSection }: NavigationProps) {
  const sections = ['Home', 'Experience', 'Skills', 'Projects', 'Contact'];

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 shadow-sm"
      style={{ borderBottomColor: '#4A3E3D' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="font-semibold"
            style={{ color: '#4A3E3D' }}
            whileHover={{ scale: 1.05 }}
          >
            Sumita V. Shetty
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`text-sm transition-colors ${
                  activeSection === section.toLowerCase()
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-secondary'
                }`}
              >
                {section}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.a
              href="https://github.com/Blackhole1909"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/sumita-shetty/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={resumeFile}
              download
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">Resume</span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
