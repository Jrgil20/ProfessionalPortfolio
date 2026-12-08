import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';

const SkillsSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
            {t.sections.skillsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.sections.skillsSubtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (i % 3) * 0.05 }}
              className="border-t border-slate-200 dark:border-slate-800 py-5"
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">
                {cat.title[language]}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;
