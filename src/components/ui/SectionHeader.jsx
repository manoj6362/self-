import { motion } from 'framer-motion';

export default function SectionHeader({ title, subtitle, centered = true }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[var(--font-heading)] flex items-center gap-3 justify-center md:justify-start" style={{ justifyContent: centered ? 'center' : 'flex-start' }}>
          {centered && <span className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[var(--color-primary)]"></span>}
          <span className="gradient-text">{title}</span>
          <span className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[var(--color-primary)]"></span>
        </h2>
        {subtitle && (
          <p className="text-[var(--color-dark-muted)] text-lg max-w-2xl mx-auto md:mx-0" style={{ margin: centered ? '0 auto' : '0' }}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
