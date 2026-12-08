import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Terminal,
  Clock,
  Award,
  ExternalLink,
  GitBranch,
  Instagram
} from 'lucide-react';

const ContactSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub': return <Github size={16} className="flex-shrink-0" />;
      case 'GitHub Lab': return <GitBranch size={16} className="flex-shrink-0" />;
      case 'LinkedIn': return <Linkedin size={16} className="flex-shrink-0" />;
      case 'Telegram': return <Send size={16} className="flex-shrink-0" />;
      case 'Codeforces': return <Terminal size={16} className="flex-shrink-0" />;
      case 'WakaTime': return <Clock size={16} className="flex-shrink-0" />;
      case 'Credly': return <Award size={16} className="flex-shrink-0" />;
      case 'Instagram': return <Instagram size={16} className="flex-shrink-0" />;
      default: return <ExternalLink size={16} className="flex-shrink-0" />;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-start">

          {/* Left Column: Heading, Description & Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
                {t.sections.contactTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.sections.contactSubtitle}
              </p>
            </div>

            {/* Direct Info */}
            <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {/* Email Row */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={17} className="text-cyan-700 dark:text-cyan-400 flex-shrink-0" />
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-sm font-mono text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors truncate rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400"
                  >
                    {profileData.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400"
                  title={copied ? (language === 'es' ? 'Copiado' : 'Copied') : (language === 'es' ? 'Copiar email' : 'Copy email')}
                  aria-label={language === 'es' ? 'Copiar correo' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={16} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Location Row */}
              <div className="py-4 flex items-start gap-3">
                <MapPin size={17} className="text-cyan-700 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    {profileData.location[language]}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {profileData.availability[language]}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels List */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {t.contact.socialProfiles}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                {profileData.socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors flex items-center gap-2 text-xs font-medium min-w-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400"
                    aria-label={link.name}
                  >
                    {getSocialIcon(link.name)}
                    <span className="truncate">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Formspree Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="border-t border-slate-200 dark:border-slate-800 pt-6"
          >
            <form
              action="https://formspree.io/f/xeojygpr"
              method="POST"
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.contact.form.name} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-600 dark:focus:ring-cyan-400 focus:border-transparent focus:outline-none text-sm transition-colors"
                    placeholder={t.contact.form.namePlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.contact.form.email} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-600 dark:focus:ring-cyan-400 focus:border-transparent focus:outline-none text-sm transition-colors"
                    placeholder={t.contact.form.emailPlaceholder}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {t.contact.form.subject}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-600 dark:focus:ring-cyan-400 focus:border-transparent focus:outline-none text-sm transition-colors"
                  placeholder={t.contact.form.subjectPlaceholder}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {t.contact.form.message} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-600 dark:focus:ring-cyan-400 focus:border-transparent focus:outline-none text-sm transition-colors resize-none"
                  placeholder={t.contact.form.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg font-semibold text-white dark:text-slate-950 bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-400 dark:hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={16} />
                <span>{t.contact.form.sendButton}</span>
              </button>

              <p className="text-xs text-slate-500 dark:text-slate-400 text-center pt-1">
                {t.contact.form.privacyText}
              </p>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
