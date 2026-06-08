import { motion } from 'motion/react';
import { Video, MapPin, FileText } from 'lucide-react';

interface ProjectsProps {
  setActiveSection: (section: string) => void;
}

export default function Projects({ setActiveSection }: ProjectsProps) {
  const projects = [
    {
      icon: Video,
      title: 'Cloud Video Storage Application',
      description: 'Cloud-based video recording platform with screen, webcam, and microphone capture. Implements chunk-based uploads and FFmpeg processing for efficient storage workflows.',
      tags: ['FastAPI', 'FFmpeg', 'REST APIs', 'Cloud Storage'],
      period: 'Jan 2026',
      videoPlaceholder: true
    },
    {
      icon: MapPin,
      title: 'Bus Tracking Application System',
      description: 'Real-time bus tracking mobile application for schools using Flutter. Integrated Google Maps API and Firestore for live location updates and route visualization.',
      tags: ['Flutter', 'Firestore', 'Google Maps API', 'Real-time'],
      period: 'Nov 2024 - May 2025',
      videoPlaceholder: true
    },
    {
      icon: FileText,
      title: 'AI Text Summarization Platform',
      description: 'NLP-powered text summarization system comparing multiple models. Developed with BERT and LSTM for extractive and abstractive summarization techniques.',
      tags: ['NLP', 'BERT', 'LSTM', 'Python', 'TensorFlow'],
      period: '2024',
      videoPlaceholder: true
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-secondary">
            Additional Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Additional work showcasing expertise in mobile development, cloud infrastructure, and natural language processing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all border-2"
                style={{ borderColor: 'rgba(74, 62, 61, 0.2)' }}
              >
                <div className="relative h-48 flex items-center justify-center border-b-2" style={{ backgroundColor: 'rgba(74, 62, 61, 0.05)', borderBottomColor: 'rgba(74, 62, 61, 0.2)' }}>
                  {project.videoPlaceholder && (
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full border-2 flex items-center justify-center" style={{ backgroundColor: 'rgba(74, 62, 61, 0.1)', borderColor: 'rgba(74, 62, 61, 0.3)' }}>
                        <Icon className="w-8 h-8" style={{ color: '#4A3E3D' }} />
                      </div>
                      <p className="text-sm text-muted-foreground">Demo Available Upon Request</p>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs border" style={{ color: '#4A3E3D', borderColor: 'rgba(74, 62, 61, 0.3)' }}>
                    {project.period}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-secondary group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded text-xs bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
