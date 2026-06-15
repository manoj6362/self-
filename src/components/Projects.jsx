import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

export default function Projects() {
  const { projects, projectCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader title="Featured Projects" subtitle="Showcasing my recent work and technical capabilities" />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-lg'
                  : 'glass hover:bg-[rgba(108,92,231,0.2)] text-[var(--color-dark-text)]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className="glass-strong rounded-2xl overflow-hidden card-hover flex flex-col border border-[var(--color-dark-border)]"
              >
                {/* Optional Image Area - using placeholder gradient if no image */}
                <div className="h-48 w-full bg-gradient-to-br from-[var(--color-dark-bg)] to-[var(--color-dark-card)] relative overflow-hidden flex items-center justify-center border-b border-[var(--color-dark-border)]">
                   <div className="absolute inset-0 bg-grid opacity-30"></div>
                   <h3 className="text-2xl font-bold font-[var(--font-heading)] opacity-20 relative z-10 px-4 text-center">{project.title}</h3>
                   {project.category === 'Agentic AI' && <div className="absolute top-4 right-4 bg-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full text-white">Agentic AI</div>}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[var(--color-secondary)] text-sm font-semibold">{project.category}</span>
                    <span className="text-[var(--color-dark-muted)] text-xs">{project.timeline}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold font-[var(--font-heading)] mb-3">{project.title}</h3>
                  
                  <p className="text-[var(--color-dark-muted)] text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-xs uppercase tracking-wider text-[var(--color-dark-muted)] mb-2 font-semibold">Key Achievements</h4>
                    <ul className="list-disc list-inside text-sm text-[var(--color-dark-text)] space-y-1">
                      {project.achievements.slice(0, 2).map((achievement, i) => (
                        <li key={i} className="text-sm opacity-90">{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="tech-tag">{tag}</span>
                    ))}
                  </div>

                  <div className="flex gap-4 border-t border-[var(--color-dark-border)] pt-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-[var(--color-primary)] transition-colors">
                        <FiGithub size={18} /> Code
                      </a>
                    )}
                    {project.demo && project.demo !== '#' && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-[var(--color-secondary)] transition-colors">
                        <FiExternalLink size={18} /> Live Demo
                      </a>
                    )}
                    {project.paperLink && project.paperLink !== '#' && (
                      <a href={project.paperLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-[var(--color-accent)] transition-colors">
                        <FiExternalLink size={18} /> Paper
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
