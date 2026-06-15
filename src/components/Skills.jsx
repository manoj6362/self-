import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

export default function Skills() {
  const { skills, skillCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="section-padding bg-[var(--color-dark-surface)] relative">
      <div className="container-custom">
        <SectionHeader title="Core Competencies" subtitle="Technologies and tools I work with" />

        <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-lg'
                    : 'glass hover:bg-[rgba(108,92,231,0.2)] text-[var(--color-dark-text)]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-dark-muted)]" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl py-2 pl-10 pr-4 text-[var(--color-dark-text)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="glass p-4 rounded-xl flex items-center gap-3 card-hover"
              >
                <div className="w-2 h-2 rounded-full bg-[var(--color-secondary)]"></div>
                <span className="font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredSkills.length === 0 && (
          <div className="text-center text-[var(--color-dark-muted)] mt-10">
            No skills found matching your search.
          </div>
        )}
      </div>
    </section>
  );
}
