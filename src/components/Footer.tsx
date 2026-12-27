import { ArrowUp, Download, Github, Linkedin, Mail } from 'lucide-react';
import { CV_FILENAME, CV_URL, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#06070A]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9A959]/35 bg-[#0E121B]">
              <span className="font-display text-sm font-bold tracking-wider">
                <span className="text-[#F5F7FA]">K</span>
                <span className="text-[#E5B966]">A</span>
              </span>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-[#F5F7FA]">
                {PERSONAL_INFO.fullName}
              </p>
              <p className="mt-0.5 text-sm text-[#8F9BB0]">
                {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#9AA6BA]">
            {NAV_ITEMS.filter((item) =>
              [
                'about',
                'expertise',
                'skills',
                'projects',
                'experience',
                'education',
                'certifications',
                'contact',
              ].includes(item.id)
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#F3CE82]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email to Kirlos Ayad"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kirlos Ayad on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kirlos Ayad on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={CV_URL}
              download={CV_FILENAME}
              aria-label="Download CV"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#D9A959]/35 bg-[#D9A959]/10 px-3.5 text-xs font-semibold text-[#F3CE82] transition-colors hover:bg-[#D9A959]/20"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CV</span>
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#737E94] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. Crafted with React, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-[#7A8599]">
            Applied AI · Full-Stack Engineering · Intelligent Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
