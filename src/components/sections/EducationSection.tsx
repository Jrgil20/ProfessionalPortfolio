import React from 'react';
import { motion } from 'framer-motion';
import { educationList, certificationsList, languagesList } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { ExternalLink, CheckCircle } from 'lucide-react';

const EducationSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section
      id="education"
      className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
            {t.sections.educationTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.sections.educationSubtitle}
          </p>
        </div>

        {/* Education Entries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 mb-14">
          {educationList.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="border-t border-slate-200 dark:border-slate-800 py-6"
            >
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {edu.degree[language]}
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {edu.period}
                </span>
              </div>

              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400 mb-3">
                {edu.institution} — {edu.location}
              </p>

              {edu.scholarshipOrDistinction && (
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {edu.scholarshipOrDistinction[language]}
                </p>
              )}
            </motion.article>
          ))}
        </div>

        {/* Certifications Subsection */}
        <div className="mb-14">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            {t.sections.certificationsTitle}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
            {certificationsList.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: (index % 3) * 0.05 }}
                className="border-t border-slate-200 dark:border-slate-800 py-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {cert.name}
                    </h4>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-700 dark:text-cyan-400 hover:text-cyan-900 dark:hover:text-cyan-300 transition-colors p-0.5 flex-shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400"
                        aria-label={`Ver credencial oficial de ${cert.name}`}
                        title="Ver credencial en Credly"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    {cert.issuer}
                  </p>

                  {cert.skills && (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-700 dark:text-cyan-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400"
                    >
                      <CheckCircle size={13} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                      <span>{t.buttons.verifyCredential}</span>
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Languages Subsection */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            {t.sections.languagesTitle}
          </h3>

          <div className="border-t border-slate-200 dark:border-slate-800 py-5 grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-3">
            {languagesList.map((lang) => (
              <div key={lang.name.es} className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {lang.name[language]}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {lang.proficiency[language]}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default EducationSection;
