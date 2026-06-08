import { motion, useInView } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

interface ContactProps {
  setActiveSection: (section: string) => void;
}

export default function Contact({ setActiveSection }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) setActiveSection('contact');
  }, [isInView, setActiveSection]);

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sumitashetty19@gmail.com',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=sumitashetty19@gmail.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Sumita Shetty',
      link: 'https://www.linkedin.com/in/sumita-shetty/'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@sumitashetty',
      link: 'https://github.com/Blackhole1909'
    }
  ];

  return (
    <section id="contact" ref={ref} className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-secondary">
            Get in Touch
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I'm open to discussing AI engineering opportunities, collaborations, and technical projects.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-12">
              <div className="grid md:grid-cols-3 gap-4 mb-12">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.a
                      key={index}
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -10, scale: 1.05 }}
                      className="flex flex-col items-center gap-4 p-6 rounded-lg bg-white hover:shadow-lg transition-all group border-2"
                      style={{ borderColor: 'rgba(74, 62, 61, 0.2)' }}
                    >
                      <div className="p-4 rounded-lg border-2 transition-all" style={{ backgroundColor: 'rgba(74, 62, 61, 0.1)', borderColor: 'rgba(74, 62, 61, 0.3)' }}>
                        <Icon className="w-6 h-6 transition-colors" style={{ color: '#4A3E3D' }} />
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground mb-1">{info.label}</div>
                        <div className="font-medium group-hover:text-primary transition-colors text-sm text-secondary">
                          {info.value}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="p-8 rounded-xl border-2" style={{ backgroundColor: 'rgba(74, 62, 61, 0.05)', borderColor: 'rgba(74, 62, 61, 0.3)' }}>
              <h4 className="font-bold mb-6 text-xl text-center text-secondary">Areas of Interest</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#4A3E3D' }} />
                  <span className="text-muted-foreground">AI Engineering Roles</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#4A3E3D' }} />
                  <span className="text-muted-foreground">Full-Stack Development</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#4A3E3D' }} />
                  <span className="text-muted-foreground">Backend Engineering</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#4A3E3D' }} />
                  <span className="text-muted-foreground">Machine Learning Projects</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center border-t pt-8"
          style={{ borderTopColor: 'rgba(74, 62, 61, 0.3)' }}
        >
          <p style={{ color: '#4A3E3D' }}>
            © 2026 Sumita V. Shetty
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Built with React, TypeScript, and Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
}
