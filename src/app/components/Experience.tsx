import { motion, useInView } from 'motion/react';
import { useRef, useEffect } from 'react';
import { GraduationCap, Briefcase, Award, Building2 } from 'lucide-react';

interface ExperienceProps {
  setActiveSection: (section: string) => void;
}

export default function Experience({ setActiveSection }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) setActiveSection('experience');
  }, [isInView, setActiveSection]);

  const timeline = [
    {
      icon: GraduationCap,
      title: "AI & Data Science",
      subtitle: "Visvesvaraya Technological University",
      description: "Bachelor of Engineering in Artificial Intelligence and Data Science, developing expertise in machine learning and intelligent systems",
      year: "Present"
    },
    {
      icon: Briefcase,
      title: "AI Analyst",
      subtitle: "S3K Technologies",
      description: "Built scalable backend services with FastAPI and PostgreSQL, improving API performance by 25%",
      year: "2025-2026"
    },
    {
      icon: Briefcase,
      title: "Frontend Developer Intern",
      subtitle: "UNext Learning",
      description: "Developed optimized Angular components, improving system performance and reducing UI bugs",
      year: "2025"
    },
    {
      icon: Award,
      title: "R&D Intern",
      subtitle: "ProBits Technologies",
      description: "Researched YOLOv8 for traffic signal recognition, achieving improved detection accuracy",
      year: "2023"
    }
  ];

  const experiences = [
    {
      company: 'S3K Technologies',
      role: 'AI Analyst',
      period: 'Nov 2025 - May 2026',
      highlights: [
        'Developed scalable backend services with FastAPI and PostgreSQL, improving API response time by 25%',
        'Enhanced frontend performance using React.js, reducing page load time by 20%',
        'Led Microsoft Copilot training sessions for 50+ participants'
      ],
      skills: ['FastAPI', 'PostgreSQL', 'React.js', 'AI Integration', 'Training']
    },
    {
      company: 'UNext Learning Private Limited',
      role: 'Frontend Development Intern',
      period: 'Mar 2025 - Jun 2025',
      highlights: [
        'Built optimized, scalable components using Angular and TypeScript',
        'Improved system performance by 10% and reduced UI bugs by 15%',
        'Collaborated in Agile sprints, contributing to 5+ feature updates'
      ],
      skills: ['Angular', 'TypeScript', 'Performance', 'Agile']
    },
    {
      company: 'ProBits Technologies Pvt Ltd.',
      role: 'R&D Intern',
      period: 'Oct 2023 - Nov 2023',
      highlights: [
        'Researched YOLOv8 for real-time traffic signal recognition systems',
        'Benchmarked deep learning models, achieving 8% improvement in detection accuracy',
        'Analyzed models for surveillance and autonomous driving applications'
      ],
      skills: ['YOLOv8', 'Computer Vision', 'Deep Learning', 'Research']
    }
  ];

  const certifications = [
    {
      title: 'IBM Data Science Professional Certificate',
      issuer: 'Coursera',
      icon: Award
    },
    {
      title: 'Google Cybersecurity Professional Certificate',
      issuer: 'Coursera',
      icon: Award
    },
    {
      title: 'Introduction to Artificial Intelligence',
      issuer: 'Infosys SpringBoard',
      icon: Award
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-secondary">
            Background & Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A journey through education, professional development, and technical growth
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px" style={{ backgroundColor: '#4A3E3D', opacity: 0.3 }} />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-4 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: '#4A3E3D' }}
                >
                  <item.icon className="w-4 h-4 text-white" />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-card rounded-xl p-6 hover:shadow-lg transition-all border"
                  style={{ borderColor: 'rgba(74, 62, 61, 0.2)' }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-xl mb-1 text-secondary">{item.title}</h3>
                      <p className="text-primary font-medium">{item.subtitle}</p>
                    </div>
                    <span className="text-sm px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(74, 62, 61, 0.1)', color: '#4A3E3D' }}>
                      {item.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-3">{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">
              3+
            </div>
            <div className="text-muted-foreground">Professional Certifications</div>
          </div>
          <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">
              5+
            </div>
            <div className="text-muted-foreground">Technical Projects</div>
          </div>
          <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">
              25%
            </div>
            <div className="text-muted-foreground">Performance Improvement</div>
          </div>
        </motion.div>

        {/* Detailed Experience */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold mb-8 text-center text-secondary">
            Professional Experience
          </h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-card rounded-xl p-8 hover:shadow-lg transition-all border-2"
                style={{ borderColor: 'rgba(74, 62, 61, 0.2)' }}
              >
                <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg border-2" style={{ backgroundColor: 'rgba(74, 62, 61, 0.1)', borderColor: 'rgba(74, 62, 61, 0.3)' }}>
                      <Building2 className="w-6 h-6" style={{ color: '#4A3E3D' }} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-1 text-secondary">{exp.role}</h3>
                      <p className="text-primary text-lg">{exp.company}</p>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#4A3E3D' }} />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center text-secondary">
            Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-xl bg-primary/5 border border-primary/20 text-center"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h4 className="font-bold mb-2 text-secondary">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
