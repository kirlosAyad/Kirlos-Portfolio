import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { CV_FILENAME, CV_URL, PERSONAL_INFO } from '../data/portfolio';
import { InteractiveTerminal } from './InteractiveTerminal';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative z-10 flex min-h-screen flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Identity & CTA Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            {/* Availability & Location Indicator */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A959]/30 bg-[#D9A959]/[0.08] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[11.5px] font-medium tracking-wide text-[#F3CE82]">
                  {PERSONAL_INFO.availability}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11.5px] text-[#9AA6BA]">
                <MapPin className="h-3.5 w-3.5 text-[#D9A959]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Monogram Accent + Name */}
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.26em] text-[#D9A959]">
              Portfolio · {PERSONAL_INFO.title}
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F7FA] sm:text-5xl xl:text-[3.55rem]">
              Kirlos Ayad
              <span className="text-gold-gradient mt-1 block">
                Libeb Eskander
              </span>
            </h1>

            {/* Professional Title & Focus */}
            <p className="mt-5 font-display text-xl font-medium text-[#E2E8F0] sm:text-2xl">
              {PERSONAL_INFO.title}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#D9A959]/90 sm:text-[13px]">
              {PERSONAL_INFO.focusAreas.map((area, index) => (
                <span key={area} className="inline-flex items-center gap-2.5">
                  <span>{area}</span>
                  {index < PERSONAL_INFO.focusAreas.length - 1 ? (
                    <span className="text-white/20" aria-hidden="true">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </div>

            {/* Introduction */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A8B3C5] sm:text-[17px]">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-gold group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                <span>Explore My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D9A959]/40 bg-[#D9A959]/[0.08] px-5 py-3.5 text-sm font-semibold text-[#F3CE82] transition-all duration-200 hover:border-[#E5B966] hover:bg-[#D9A959]/[0.15]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-[#E2E8F0] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social & Direct Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
              <a
                href={PERSONAL_INFO.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-[#B6C0D0] transition-colors hover:border-[#D9A959]/40 hover:text-[#F3CE82]"
              >
                <Linkedin className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-[#B6C0D0] transition-colors hover:border-[#D9A959]/40 hover:text-[#F3CE82]"
              >
                <Github className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-[#B6C0D0] transition-colors hover:border-[#D9A959]/40 hover:text-[#F3CE82]"
              >
                <Mail className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Developer Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <InteractiveTerminal />
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-14 hidden justify-center lg:flex">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#7A8599] transition-colors hover:text-[#E5B966]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
