import { motion } from 'framer-motion';
import { ArrowUpRight, BrainCircuit, Layers, Sparkles, Workflow } from 'lucide-react';
import { EXPERTISE_PILLARS, type ExpertisePillar } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  layers: Layers,
  workflow: Workflow,
} as const;

function PillarIcon({ icon }: { icon: ExpertisePillar['icon'] }) {
  const Icon = ICON_MAP[icon];
  return <Icon className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />;
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Expertise"
          title="Core Engineering Domains"
          subtitle="Four complementary disciplines reflecting my academic foundation, remote AI engineering roles, and production software delivery."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {EXPERTISE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <SpotlightCard as="article" className="flex h-full flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D9A959]/30 bg-[#D9A959]/[0.09]">
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    <span className="font-mono text-xs text-[#6F7B91]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#D9A959]/90">
                    {pillar.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A3AFC2] sm:text-[15px]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A959]"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                    Applied In
                  </span>
                  <a
                    href={`#project-${pillar.relatedProjectId}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3CE82] transition-colors hover:text-[#FFF0CE]"
                  >
                    <span>{pillar.relatedProjectName}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
