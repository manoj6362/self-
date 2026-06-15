import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import { HiOutlineEye } from 'react-icons/hi';
import portfolioData from '../data/portfolioData';

const floatingShapes = [
  { size: 120, top: '15%', left: '8%', delay: 0, color: 'var(--color-primary)', opacity: 0.08 },
  { size: 80, top: '25%', right: '12%', delay: 1, color: 'var(--color-secondary)', opacity: 0.06 },
  { size: 60, bottom: '30%', left: '15%', delay: 2, color: 'var(--color-accent)', opacity: 0.07 },
  { size: 100, bottom: '20%', right: '8%', delay: 0.5, color: 'var(--color-primary)', opacity: 0.05 },
  { size: 40, top: '50%', left: '50%', delay: 1.5, color: 'var(--color-secondary)', opacity: 0.08 },
];

export default function Hero() {
  const { name, headline, subheading, resumeUrl } = portfolioData.personal;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid"
    >
      {/* Animated gradient orbs */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] animate-float"
        style={{ background: 'radial-gradient(circle, rgba(108,92,231,0.15), transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[100px] animate-float-delayed"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)' }}
      />

      {/* Floating geometric shapes */}
      {floatingShapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-2xl"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            right: s.right,
            background: s.color,
            opacity: s.opacity,
            rotate: 45,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [45, 50, 45],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: s.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Main content */}
      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Greeting tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-8 text-sm font-medium"
            style={{ color: 'var(--color-secondary)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="gradient-text">{name}</span>
          </motion.h1>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl lg:text-2xl font-medium mb-4 max-w-3xl mx-auto"
            style={{ color: 'var(--color-dark-muted)', fontFamily: 'var(--font-heading)' }}
          >
            {headline}
          </motion.p>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base md:text-lg mb-10 max-w-2xl mx-auto opacity-70"
          >
            {subheading}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-base"
            >
              <HiOutlineEye size={18} />
              View My Work
            </button>
            <a href={resumeUrl} download className="btn-secondary text-base">
              <FiDownload size={18} />
              Download Resume
            </a>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline text-base"
            >
              <FiMail size={18} />
              Get in Touch
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs font-medium opacity-50" style={{ fontFamily: 'var(--font-heading)' }}>Scroll Down</span>
          <FiArrowDown size={18} className="opacity-50" />
        </motion.div>
      </div>
    </section>
  );
}
