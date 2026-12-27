import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, Languages } from 'lucide-react';
import { EDUCATION, LANGUAGES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function EducationSection() {
  // Circumference for r = 46 is ~289.03
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - EDUCATION.scoreNumeric / 100);

  return (
    <section
      id="education"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Education & Languages"
          title="Academic Foundation"
          subtitle="Undergraduate specialization in Artificial Intelligence Technology graduated with honors, paired with bilingual professional communication."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-12">
          {/* Degree & Honors Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-9">
              <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-start">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#D9A959]/35 bg-[#D9A959]/10 px-3 py-1 font-mono text-xs text-[#F3CE82]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EDUCATION.period}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#F5F7FA]">
                    {EDUCATION.degree}
                  </h3>

                  <p className="mt-2.5 flex items-center gap-2 text-base text-[#B6C0D0]">
                    <GraduationCap
                      className="h-4.5 w-4.5 shrink-0 text-[#D9A959]"
                      aria-hidden="true"
                    />
                    <span>{EDUCATION.institution}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2 rounded-xl border border-[#D9A959]/35 bg-[#0A0D14] px-4 py-2.5">
                      <Award className="h-4 w-4 text-[#E5B966]" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#7A8599]">
                          Standing
                        </p>
                        <p className="text-sm font-semibold text-[#F3CE82]">
                          {EDUCATION.grade}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#0A0D14] px-4 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#7A8599]">
                        Overall Score
                      </p>
                      <p className="text-sm font-semibold text-[#F5F7FA]">
                        {EDUCATION.score}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Circular Score Indicator */}
                <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#080A0F] p-5">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <svg
                      viewBox="0 0 112 112"
                      className="h-full w-full -rotate-90"
                      aria-label={`Overall score ${EDUCATION.score}`}
                    >
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        fill="none"
                        stroke="url(#scoreGold)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                      />
                      <defs>
                        <linearGradient id="scoreGold" x1="0" y1="0" x2="112" y2="112">
                          <stop offset="0%" stopColor="#F3CE82" />
                          <stop offset="100%" stopColor="#B8883B" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-xl font-bold text-[#F5F7FA]">
                        {EDUCATION.score}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#D9A959]">
                        Honors
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9A959]/30 bg-[#D9A959]/[0.09]">
                    <Languages className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                      Languages
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                      Communication Proficiency
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-xl border border-white/[0.08] bg-[#090C13] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-[#F5F7FA]">
                          {lang.name}
                        </span>
                        <span className="rounded-md border border-[#D9A959]/30 bg-[#D9A959]/10 px-2.5 py-0.5 font-mono text-[10.5px] text-[#F3CE82]">
                          {lang.levelLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA6BA]">
                        {lang.proficiency}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
