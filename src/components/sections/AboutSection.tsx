import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { Boxes, BrainCircuit, GraduationCap, Building2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  const { t, language } = useLanguage();
  const es = language === 'es';

  const pillars = [
    {
      icon: <Boxes size={18} className="text-cyan-700 dark:text-cyan-400" />,
      title: es ? 'Producción real' : 'Real production',
      desc: es
        ? 'Zivo: backend y cloud para un cliente en EE. UU., con webhooks idempotentes y cumplimiento A2P.'
        : 'Zivo: backend and cloud for a US client, with idempotent webhooks and A2P compliance.'
    },
    {
      icon: <BrainCircuit size={18} className="text-cyan-700 dark:text-cyan-400" />,
      title: es ? 'AI Systems' : 'AI Systems',
      desc: es
        ? 'SLM de 1.5B afinado con LoRA y cuantizado a 4 bits, verificado con AST determinista y publicado en Hugging Face.'
        : '1.5B SLM fine-tuned with LoRA and quantized to 4 bits, verified with deterministic AST and published on Hugging Face.'
    },
    {
      icon: <GraduationCap size={18} className="text-cyan-700 dark:text-cyan-400" />,
      title: es ? 'Fundamentos' : 'Foundations',
      desc: es
        ? 'ICPC Super Regional, Clean Architecture y DDD. La base algorítmica es lo que hace predecible el resto.'
        : 'ICPC Super Regional, Clean Architecture, and DDD. The algorithmic base is what makes the rest predictable.'
    },
    {
      icon: <Building2 size={18} className="text-cyan-700 dark:text-cyan-400" />,
      title: es ? 'Enterprise' : 'Enterprise',
      desc: es
        ? 'IBM Z Student Ambassador: mainframe, COBOL y el ángulo que abre banca y seguros.'
        : 'IBM Z Student Ambassador: mainframe, COBOL, and the angle that opens banking and insurance.'
    }
  ];

  return (
    <section id="about" className="scroll-mt-20 md:scroll-mt-24 py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-4">
              {t.sections.aboutTitle}
            </h2>

            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
              {es
                ? 'Ingeniero de Software con la carga académica 100% completada en Ingeniería Informática (UCAB) y disponibilidad full-time desde enero 2027. Trabajo en el punto donde el backend se encuentra con la IA: sistemas que corren en producción y modelos que se pueden verificar.'
                : 'Software Engineer with completed Informatics Engineering coursework at UCAB and full-time availability from January 2027. I work where backend meets AI: systems that run in production and models that can be verified.'}
            </p>

            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {es
                ? 'Prefiero entregar sistemas completos antes que prototipos: despliegue, observabilidad, pruebas y una decisión de arquitectura que se sostenga en una entrevista técnica. El resto —hackathones, docencia, comunidad— sale de la misma costumbre de construir en público.'
                : 'I would rather ship complete systems than prototypes: deployment, observability, tests, and an architecture decision that holds up in a technical interview. The rest —hackathons, teaching, community— comes from the same habit of building in public.'}
            </p>

            <div className="flex flex-wrap gap-2">
              {(es
                ? ['TypeScript', 'Python', 'PostgreSQL', 'Supabase', 'Node.js', 'FastAPI', 'React', 'Docker']
                : ['TypeScript', 'Python', 'PostgreSQL', 'Supabase', 'Node.js', 'FastAPI', 'React', 'Docker']
              ).map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex gap-4 py-5"
              >
                <div className="mt-0.5 flex-shrink-0">{p.icon}</div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{p.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
