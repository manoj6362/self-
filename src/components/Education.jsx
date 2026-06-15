import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

export default function Education() {
  const { degree, field, university, duration, cgpa, distinction } = portfolioData.education;

  return (
    <section id="education" className="section-padding bg-[var(--color-dark-surface)] relative">
      <div className="container-custom">
        <SectionHeader title="Education" subtitle="My academic background" />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-8 md:pl-0"
          >
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-secondary)] to-transparent md:-translate-x-1/2"></div>
            
            {/* Education Item */}
            <div className="relative md:w-1/2 md:pr-12 md:ml-auto md:mr-0">
              {/* Timeline Dot */}
              <div className="absolute left-[-32px] md:left-[-6px] top-6 w-4 h-4 rounded-full bg-[var(--color-dark-surface)] border-2 border-[var(--color-primary)] z-10 md:transform md:-translate-x-1/2 glow-primary"></div>
              
              <div className="glass-strong p-6 md:p-8 rounded-2xl card-hover relative overflow-hidden">
                {/* Decorative glow */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-[var(--color-primary)] opacity-10 rounded-full blur-2xl"></div>
                
                <div className="flex flex-col gap-4 relative z-10">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-[var(--font-heading)] mb-1 gradient-text">{degree}</h3>
                    <h4 className="text-lg text-[var(--color-dark-text)] font-medium">{field}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-2 text-sm text-[var(--color-dark-muted)]">
                    <div className="flex items-center gap-2">
                      <FiMapPin className="text-[var(--color-secondary)]" />
                      <span>{university}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar className="text-[var(--color-secondary)]" />
                      <span>{duration}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <div className="px-4 py-2 rounded-lg bg-[rgba(108,92,231,0.1)] border border-[rgba(108,92,231,0.2)] text-[var(--color-primary-light)] font-bold text-lg inline-flex items-center gap-2">
                      CGPA: {cgpa}
                    </div>
                    
                    {distinction && (
                      <div className="px-4 py-2 rounded-lg bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)] text-[var(--color-secondary)] font-medium text-sm inline-flex items-center gap-2">
                        <FiAward /> Distinction
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
