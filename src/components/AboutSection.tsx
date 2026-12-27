import { motion } from 'framer-motion';
import { Award, Download, GraduationCap, Languages, MapPin } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CV_FILENAME,
  CV_URL,
  EDUCATION,
  PERSONAL_INFO,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering Practical Software Around Artificial Intelligence"
          subtitle="Combining academic distinction in AI Technology with hands-on software engineering across web, mobile, and intelligent systems."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Abstract Initials Identity Card (No Fake Portrait Photo) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                {/* Geometric Abstract Monogram Artwork */}
                <div className="relative mb-7 flex h-56 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#080A0F]">
                  {/* Subtle concentric geometric grid SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 220"
                    className="absolute inset-0 h-full w-full opacity-75"
                    fill="none"
                  >
                    <defs>
                      <radialGradient id="emblemGlow" cx="50%" cy="50%" r="55%">
                        <stop offset="0%" stopColor="#D9A959" stopOpacity="0.22" />
                        <stop offset="60%" stopColor="#D9A959" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#080A0F" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="ringStroke" x1="0" y1="0" x2="320" y2="220">
                        <stop offset="0%" stopColor="#F3CE82" stopOpacity="0.55" />
                        <stop offset="50%" stopColor="#D9A959" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#F3CE82" stopOpacity="0.45" />
                      </linearGradient>
                    </defs>
                    <rect width="320" height="220" fill="url(#emblemGlow)" />
                    <circle cx="160" cy="110" r="88" stroke="url(#ringStroke)" strokeWidth="1" strokeDasharray="3 5" />
                    <circle cx="160" cy="110" r="64" stroke="url(#ringStroke)" strokeWidth="1" />
                    <polygon
                      points="160,34 226,72 226,148 160,186 94,148 94,72"
                      stroke="#D9A959"
                      strokeOpacity="0.24"
                      strokeWidth="1"
                    />
                    <line x1="24" y1="110" x2="90" y2="110" stroke="#D9A959" strokeOpacity="0.22" />
                    <line x1="230" y1="110" x2="296" y2="110" stroke="#D9A959" strokeOpacity="0.22" />
                    <circle cx="94" cy="72" r="2.5" fill="#E5B966" />
                    <circle cx="226" cy="148" r="2.5" fill="#E5B966" />
                    <circle cx="160" cy="34" r="2" fill="#F5F7FA" fillOpacity="0.6" />
                    <circle cx="160" cy="186" r="2" fill="#F5F7FA" fillOpacity="0.6" />
                  </svg>

                  {/* Center Monogram Crest */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D9A959]/45 bg-[#0D111A]/95 shadow-[0_0_40px_-8px_rgba(217,169,89,0.45)]">
                      <span className="font-display text-3xl font-bold tracking-wider">
                        <span className="text-[#F5F7FA]">K</span>
                        <span className="text-gold-gradient">A</span>
                      </span>
                    </div>
                    <span className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#D9A959]">
                      AI &amp; Software Engineer
                    </span>
                  </div>
                </div>

                {/* Verified Identity Metadata */}
                <div className="space-y-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                    <span className="inline-flex items-center gap-2 text-[#8F9BB0]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#D9A959]" aria-hidden="true" />
                      Location
                    </span>
                    <span className="font-medium text-[#F5F7FA]">{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                    <span className="inline-flex items-center gap-2 text-[#8F9BB0]">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[#D9A959]" aria-hidden="true" />
                      University
                    </span>
                    <span className="font-medium text-[#F5F7FA]">{EDUCATION.abbreviation} ({EDUCATION.period})</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                    <span className="inline-flex items-center gap-2 text-[#8F9BB0]">
                      <Award className="h-4 w-4 shrink-0 text-[#D9A959]" aria-hidden="true" />
                      Honors
                    </span>
                    <span className="text-right font-medium text-[#F3CE82]">
                      {EDUCATION.grade} · {EDUCATION.score}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[#8F9BB0]">
                      <Languages className="h-4 w-4 shrink-0 text-[#D9A959]" aria-hidden="true" />
                      Languages
                    </span>
                    <span className="font-medium text-[#F5F7FA]">Arabic · English</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D9A959]/35 bg-[#D9A959]/[0.08] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F3CE82] transition-colors hover:border-[#E5B966] hover:bg-[#D9A959]/15"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Full CV (PDF)</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Narrative & Factual Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between gap-6 lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9A959]">
                Professional Background
              </p>

              <blockquote className="mt-4 border-l-2 border-[#D9A959] pl-5 text-lg leading-relaxed text-[#E8EDF5] sm:text-xl sm:leading-relaxed">
                {PERSONAL_INFO.aboutSummary}
              </blockquote>

              <p className="mt-6 text-[15px] leading-relaxed text-[#9AA6BA]">
                From bilingual Next.js healthcare and church management systems to Flutter smart
                transportation applications and real-time YOLO computer vision monitoring, my work
                bridges machine learning research with reliable, user-facing software engineering.
              </p>
            </SpotlightCard>

            {/* 3 Strictly CV-Grounded Highlights */}
            <div className="grid gap-4 sm:grid-cols-3">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <SpotlightCard key={item.label} className="p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F9BB0]">
                    {item.label}
                  </p>
                  <p className="text-gold-gradient mt-2 font-display text-2xl font-bold">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#9AA6BA]">
                    {item.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
