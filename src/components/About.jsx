import { motion } from 'framer-motion';
import { FiCode, FiAward, FiBookOpen, FiStar } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

const iconMap = {
  projects: <FiCode size={24} />,
  certs: <FiAward size={24} />,
  papers: <FiBookOpen size={24} />,
  education: <FiStar size={24} />
};

export default function About() {
  const { about, highlights } = portfolioData.personal;

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader title="About Me" subtitle="My journey, skills, and goals" />

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Profile Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/5 flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] opacity-20 blur-xl animate-pulse-glow"></div>
              <div className="gradient-border w-full h-full">
                <div className="w-full h-full rounded-2xl bg-[var(--color-dark-surface)] overflow-hidden flex items-center justify-center relative p-1 z-10 glass-strong">
                  {/* Placeholder for actual image */}
                  <img
                    src="https://ui-avatars.com/api/?name=Manoj+Kumar&size=512&background=random&color=fff&font-size=0.33"
                    alt="Manoj Kumar TN"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-3/5"
          >
            <p className="text-lg leading-relaxed mb-8 text-[var(--color-dark-muted)]">
              {about}
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="glass p-5 rounded-xl flex flex-col items-center text-center card-hover"
                >
                  <div className="text-[var(--color-secondary)] mb-3">
                    {iconMap[item.icon]}
                  </div>
                  <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-1">
                    {item.value}
                  </h3>
                  <p className="text-sm text-[var(--color-dark-muted)] font-medium">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
