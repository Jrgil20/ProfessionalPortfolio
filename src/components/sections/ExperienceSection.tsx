import React from 'react';
import { motion } from 'framer-motion';
import { experienceTimeline } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';

const ExperienceSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="experience" className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
            {t.sections.experienceTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.sections.experienceSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12">
          {experienceTimeline.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (index % 2) * 0.05 }}
              className="border-t border-slate-200 dark:border-slate-800 py-6"
            >
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {item.role[language]}
                </h3>
                <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
                  {language === 'es' && item.periodEs ? item.periodEs : item.period}
                </span>
              </div>

              <p className="text-xs text-slate-500 mb-3">{item.organization}</p>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description[language]}
              </p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;
