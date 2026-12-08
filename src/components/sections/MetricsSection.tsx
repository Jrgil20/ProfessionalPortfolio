import React from 'react';
import { impactMetrics } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { ArrowUpRight } from 'lucide-react';

const MetricsSection: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section
      id="metrics"
      className="scroll-mt-20 md:scroll-mt-24 py-10 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-6">
          {impactMetrics.map((metric) => {
            const content = (
              <>
                <div className="text-2xl font-semibold font-mono tracking-tight text-slate-900 dark:text-white">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-snug flex items-start gap-1">
                  <span>{metric.label[language]}</span>
                  {metric.sourceUrl && (
                    <ArrowUpRight size={12} className="mt-0.5 flex-shrink-0 text-slate-500" />
                  )}
                </div>
              </>
            );

            return metric.sourceUrl ? (
              <a
                key={metric.id}
                href={metric.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={metric.description[language]}
                className="group hover:opacity-90 transition-opacity"
              >
                {content}
              </a>
            ) : (
              <div key={metric.id} title={metric.description[language]}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
