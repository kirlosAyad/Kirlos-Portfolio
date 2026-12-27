import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Sparkles, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS = {
  code: Code2,
  cpu: Cpu,
  sparkles: Sparkles,
  globe: Globe,
  wrench: Wrench,
} as const;

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  const Icon = CATEGORY_ICONS[icon];
  return <Icon className="h-4.5 w-4.5 text-[#E5B966]" aria-hidden="true" />;
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Technical Skills"
            title="Verified Engineering Stack"
            subtitle="Structured strictly from my CV across programming languages, AI/ML, Generative & Agentic AI, full-stack software development, and automation."
          />

          <div className="inline-flex items-center gap-3 self-start rounded-xl border border-white/[0.08] bg-[#0E121B]/80 px-4 py-2.5 text-xs text-[#9AA6BA] lg:self-auto">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D9A959]" />
              <span>Core Stack</span>
            </span>
            <span className="text-white/15">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-[#D9A959] bg-transparent" />
              <span>Formal Training</span>
            </span>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-9 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
              selectedCategory === 'all'
                ? 'border-[#D9A959]/60 bg-[#D9A959]/15 text-[#F3CE82] shadow-[0_0_24px_-10px_rgba(217,169,89,0.55)]'
                : 'border-white/[0.08] bg-white/[0.02] text-[#A3AFC2] hover:border-white/20 hover:text-[#F5F7FA]'
            }`}
          >
            <span>All Categories</span>
            <span className="rounded-md bg-black/30 px-1.5 py-0.5 font-mono text-[10px]">
              {totalSkills}
            </span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                  isSelected
                    ? 'border-[#D9A959]/60 bg-[#D9A959]/15 text-[#F3CE82] shadow-[0_0_24px_-10px_rgba(217,169,89,0.55)]'
                    : 'border-white/[0.08] bg-white/[0.02] text-[#A3AFC2] hover:border-white/20 hover:text-[#F5F7FA]'
                }`}
              >
                <span>{category.shortLabel}</span>
                <span className="rounded-md bg-black/30 px-1.5 py-0.5 font-mono text-[10px]">
                  {category.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div
          className={`mt-8 grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'md:grid-cols-2 xl:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: idx * 0.05 }}
              className={
                selectedCategory === 'all' && idx === 3
                  ? 'xl:col-span-2'
                  : selectedCategory === 'all' && idx === 4
                    ? 'md:col-span-2 xl:col-span-1'
                    : undefined
              }
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9A959]/30 bg-[#D9A959]/[0.09]">
                        <CategoryIcon icon={category.icon} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                          {category.title}
                        </h3>
                        <p className="font-mono text-[11px] text-[#7A8599]">
                          {category.skills.length} capabilities
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9AA6BA]">
                    {category.summary}
                  </p>

                  {/* Skill Pills (No invented proficiency percentages) */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group/skill inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                          skill.note === 'training'
                            ? 'border-[#D9A959]/25 bg-[#D9A959]/[0.05] text-[#E6D5B3] hover:border-[#D9A959]/50'
                            : 'border-white/[0.09] bg-[#0B0E15] text-[#E2E8F0] hover:border-[#D9A959]/45 hover:text-[#F3CE82]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            skill.note === 'training'
                              ? 'border border-[#E5B966] bg-transparent'
                              : 'bg-[#D9A959]'
                          }`}
                        />
                        <span>{skill.name}</span>
                        {skill.note ? (
                          <span className="rounded bg-[#D9A959]/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F3CE82]">
                            {skill.note}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
