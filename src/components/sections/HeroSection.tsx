import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { scrollToSection } from '../../utils/scroll';

const HeroSection: React.FC = () => {
  const { t, language } = useLanguage();

  const primaryLinks = profileData.socialLinks.filter((l) =>
    ['GitHub', 'LinkedIn', 'Hugging Face'].includes(l.name)
  );

  return (
    <section id="hero" className="relative scroll-mt-24 pt-10 pb-16 md:pt-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{profileData.availability[language]}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-4">
              {profileData.name}
            </h1>

            <p className="text-lg sm:text-xl text-cyan-700 dark:text-cyan-400 font-medium mb-6">
              {profileData.headline[language]}
            </p>

            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
              {profileData.heroPitch[language]}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                {t.hero.viewProjects}
                <ArrowRight size={18} />
              </a>

              <a
                href={profileData.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Download size={17} />
                {t.hero.downloadCV}
              </a>

              <div className="flex items-center gap-4 pl-1">
                {primaryLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    title={link.name}
                    className="text-slate-500 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
                  >
                    {link.name === 'GitHub' && <Github size={18} />}
                    {link.name === 'LinkedIn' && <Linkedin size={18} />}
                    {link.name === 'Hugging Face' && <ArrowUpRight size={18} />}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label={t.hero.contactMe}
                  title={t.hero.contactMe}
                  className="text-slate-500 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <figure className="w-64 sm:w-72 lg:w-full lg:max-w-xs">
              <div className="aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <figcaption className="flex items-center justify-between mt-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} />
                  {profileData.location[language]}
                </span>
                <span className="font-mono">{profileData.handle}</span>
              </figcaption>
            </figure>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
