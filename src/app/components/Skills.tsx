import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Brain, Server, Code, Wrench } from 'lucide-react';

interface SkillsProps {
  setActiveSection: (section: string) => void;
}

export default function Skills({ setActiveSection }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });
  const [activeCategory, setActiveCategory] = useState('AI/ML');

  useEffect(() => {
    if (isInView) setActiveSection('skills');
  }, [isInView, setActiveSection]);

  const skillCategories = {
    'AI/ML': {
      icon: Brain,
      skills: [
        'Machine Learning',
        'Deep Learning',
        'NLP & BERT',
        'Computer Vision',
        'LangChain',
        'Generative AI',
        'TensorFlow',
        'Prompt Engineering'
      ]
    },
    'Backend': {
      icon: Server,
      skills: [
        'FastAPI',
        'Django',
        'Flask',
        'PostgreSQL',
        'REST APIs',
        'MySQL'
      ]
    },
    'Frontend': {
      icon: Code,
      skills: [
        'React.js',
        'Angular',
        'TypeScript',
        'HTML/SCSS'
      ]
    },
    'Tools': {
      icon: Wrench,
      skills: [
        'Docker',
        'Git/GitHub',
        'AWS S3',
        'OpenAI API',
        'Power BI'
      ]
    }
  };

  return (
    <section id="skills" ref={ref} className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-secondary">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive expertise across AI/ML, backend development, and modern web technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {Object.entries(skillCategories).map(([category, data]) => {
            const Icon = data.icon;
            return (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`p-6 rounded-xl border-2 transition-all ${
                  activeCategory === category
                    ? 'shadow-lg text-white'
                    : 'bg-white'
                }`}
                style={{
                  backgroundColor: activeCategory === category ? '#4A3E3D' : 'white',
                  borderColor: activeCategory === category ? '#4A3E3D' : 'rgba(74, 62, 61, 0.2)'
                }}
              >
                <Icon className={`w-8 h-8 mx-auto mb-3 ${activeCategory === category ? 'text-white' : ''}`} style={{ color: activeCategory === category ? 'white' : '#2D5A27' }} />
                <div className={`font-medium ${activeCategory === category ? 'text-white' : ''}`} style={{ color: activeCategory === category ? 'white' : '#1E293B' }}>
                  {category}
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-4 rounded-lg bg-white border-2 text-center transition-all hover:shadow-md"
              style={{ borderColor: 'rgba(74, 62, 61, 0.2)' }}
            >
              <span className="font-medium text-secondary">{skill}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
