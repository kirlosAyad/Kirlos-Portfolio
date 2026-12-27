import { motion } from 'framer-motion';
import { Briefcase, Calendar, Globe } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Professional Experience"
          title="AI Engineering Timeline"
          subtitle="Remote engineering engagements focused on AI automation assistants, web app integration, model evaluation, fine-tuning, and prompt engineering."
        />

        <div className="relative mt-12">
          {/* Vertical Architectural Gold Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-[#E5B966] via-[#D9A959]/40 to-white/[0.06] sm:left-6"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Glowing Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-[9px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#E5B966] bg-[#07080B] shadow-[0_0_16px_rgba(229,185,102,0.6)] sm:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F3CE82]" />
                </div>

                <SpotlightCard as="article" className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-5 md:flex-row md:items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D9A959]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F7FA] sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#CBD5E1]">
                        <Globe className="h-3.5 w-3.5 text-[#D9A959]" aria-hidden="true" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9A959]/35 bg-[#D9A959]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#F3CE82]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#C2CCDC] sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A959]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-[#0B0E15] px-2.5 py-1 font-mono text-[11px] text-[#A8B3C5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
