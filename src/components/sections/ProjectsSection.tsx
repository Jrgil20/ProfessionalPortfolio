import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import { ProjectCategory } from '../../types/portfolio';
import { useLanguage } from '../../contexts/LanguageContext';
import { Github, ExternalLink, Star, Lock, Trophy } from 'lucide-react';

const LIMIT = 6;

const ProjectsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.projectsFilter.all },
    { id: 'ai-agents', label: t.projectsFilter.aiAgents },
    { id: 'backend-fullstack', label: t.projectsFilter.backendFullstack },
    { id: 'systems-algorithms', label: t.projectsFilter.systemsAlgorithms },
    { id: 'web3', label: t.projectsFilter.web3 },
    { id: 'cybersecurity', label: t.projectsFilter.cybersecurity }
  ];

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projectsData;
    return projectsData.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const visibleProjects = activeCategory === 'all' ? filteredProjects.slice(0, LIMIT) : filteredProjects;
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  return (
    <section id="projects" className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
              {t.sections.projectsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.sections.projectsSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  type="button"
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-600 hover:text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 hover:border-slate-300 dark:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    {project.stars !== undefined && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-700 dark:text-amber-400 flex-shrink-0">
                        <Star size={12} className="fill-amber-400" />
                        {project.stars}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400/90 mb-3">
                    {project.headline[language]}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {project.description[language]}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      {project.badge ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-700 dark:text-amber-400">
                          {project.badge.type === 'award' || project.badge.type === 'hackathon' ? (
                            <Trophy size={12} />
                          ) : (
                            <Lock size={12} />
                          )}
                          {project.badge.label[language]}
                        </span>
                      ) : !project.repoUrl && !project.liveUrl ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Lock size={12} />
                          {language === 'es' ? 'Código privado' : 'Private code'}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                          aria-label={`${project.title} repository`}
                        >
                          <Github size={13} />
                          {t.buttons.viewRepository}
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-cyan-700 dark:text-cyan-400 hover:text-cyan-300 transition-colors"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={13} />
                          {t.buttons.viewLiveDemo}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {hiddenCount > 0 && (
          <p className="mt-6 text-xs text-slate-500 font-mono">
            {language === 'es'
              ? `Mostrando ${visibleProjects.length} de ${filteredProjects.length}. Usa los filtros para ver el resto.`
              : `Showing ${visibleProjects.length} of ${filteredProjects.length}. Use the filters to see the rest.`}
          </p>
        )}

      </div>
    </section>
  );
};

export default ProjectsSection;
