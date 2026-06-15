import { motion } from 'framer-motion';
import { FiAward, FiCheckCircle } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

export default function Certifications() {
  const { certifications, achievements } = portfolioData;

  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader title="Certifications & Achievements" subtitle="Professional validations and milestones" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-6 flex items-center gap-3">
              <FiAward className="text-[var(--color-secondary)]" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass p-5 rounded-xl border-l-4 border-l-[var(--color-primary)] card-hover"
                >
                  <h4 className="text-lg font-bold mb-1">{cert.title}</h4>
                  <p className="text-[var(--color-dark-muted)] text-sm mb-2">{cert.subtitle}</p>
                  <span className="text-xs font-semibold px-2 py-1 bg-[rgba(255,255,255,0.05)] rounded text-[var(--color-secondary)]">
                    {cert.issuer}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-6 flex items-center gap-3">
              <FiCheckCircle className="text-[var(--color-accent)]" />
              Key Achievements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="glass-strong p-6 rounded-2xl flex flex-col items-center text-center justify-center card-hover border border-[rgba(253,121,168,0.2)]"
                >
                  <div className="w-12 h-12 rounded-full bg-[rgba(253,121,168,0.1)] flex items-center justify-center text-[var(--color-accent)] mb-4">
                    <FiAward size={24} />
                  </div>
                  <h4 className="font-bold mb-2 text-sm">{achievement.title}</h4>
                  <p className="text-xs text-[var(--color-dark-muted)] leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
