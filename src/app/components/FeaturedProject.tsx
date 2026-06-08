import { motion, useInView } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Database, Zap, MessageSquare, BarChart3, CheckCircle2 } from 'lucide-react';

interface FeaturedProjectProps {
  setActiveSection: (section: string) => void;
}

export default function FeaturedProject({ setActiveSection }: FeaturedProjectProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) setActiveSection('projects');
  }, [isInView, setActiveSection]);

  const features = [
    {
      icon: Database,
      title: 'FastAPI Backend',
      description: 'High-performance REST APIs with PostgreSQL database optimization'
    },
    {
      icon: MessageSquare,
      title: 'AI Chatbot',
      description: 'Google API-integrated conversational interface for data queries'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Real-time delivery reconciliation and performance metrics'
    },
    {
      icon: Zap,
      title: 'Automated Workflows',
      description: 'Intelligent reconciliation with validation and error handling'
    }
  ];

  const impact = [
    '25% improvement in API response time',
    'Reduced manual reconciliation work by 80%',
    'Real-time analytics for operational insights',
    'Scalable architecture for production environments'
  ];

  return (
    <section ref={ref} className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm text-primary font-medium">Featured Project</span>
          </div>
          <h2 className="text-4xl font-bold mb-4 text-secondary">
            SCM Delivery Reconciliation Platform
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Full-stack delivery reconciliation system with FastAPI, PostgreSQL, and React.js for automated analytics and intelligent data processing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-card rounded-xl p-8 border-2" style={{ borderColor: '#4A3E3D' }}>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#4A3E3D' }}>Challenge</h3>
              <p className="text-muted-foreground leading-relaxed">
                Supply chain teams faced time-consuming manual reconciliation of delivery records,
                leading to delays and limited ability to extract actionable insights from their data.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border-2" style={{ borderColor: '#4A3E3D' }}>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#4A3E3D' }}>Solution</h3>
              <p className="text-muted-foreground leading-relaxed">
                Developed a comprehensive platform combining FastAPI for backend performance,
                PostgreSQL for data reliability, and an AI-powered chatbot for natural language queries.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-card rounded-xl p-8 border-2" style={{ borderColor: '#4A3E3D' }}>
              <h3 className="text-2xl font-bold mb-6 text-secondary">Key Features</h3>
              <div className="grid grid-cols-1 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(74, 62, 61, 0.1)' }}>
                        <Icon className="w-5 h-5" style={{ color: '#4A3E3D' }} />
                      </div>
                      <div>
                        <div className="font-medium mb-1 text-secondary">{feature.title}</div>
                        <div className="text-sm text-muted-foreground">{feature.description}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/5 border border-primary/20 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center text-secondary">Results</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {impact.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          {['FastAPI', 'PostgreSQL', 'React.js', 'Google API', 'AI/ML', 'REST APIs'].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
