import { motion } from 'framer-motion';
import { Award, BadgeCheck, BookOpen, Calendar } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

function CertIcon({ category }: { category: CertificationItem['category'] }) {
  if (category === 'Track') {
    return <Award className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />;
  }
  if (category === 'Training') {
    return <BadgeCheck className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />;
  }
  return <BookOpen className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />;
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Certifications & Training"
          title="Specialized AI Tracks & Programs"
          subtitle="Structured engineering tracks and technical training in Machine Learning, Agentic AI, Deep Learning, and Computer Vision deployment."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.06 }}
            >
              <SpotlightCard as="article" className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9A959]/30 bg-[#D9A959]/[0.09]">
                      <CertIcon category={cert.category} />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-[#9AA6BA]">
                        {cert.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D9A959]/30 bg-[#D9A959]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F3CE82]">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {cert.period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 font-mono text-xs text-[#D9A959]">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F5F7FA]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7A8599]">
                    Covered Topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cert.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-white/[0.08] bg-[#0A0D14] px-2.5 py-1 text-xs text-[#CBD5E1]"
                      >
                        {topic}
                      </span>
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
