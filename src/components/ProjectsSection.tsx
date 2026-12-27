import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
} from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  type FeaturedProject,
  type ProjectLink,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

function ProjectVisualBanner({
  variant,
  number,
}: {
  variant: FeaturedProject['visualVariant'];
  number: string;
}) {
  return (
    <div className="relative h-36 overflow-hidden border-b border-white/[0.07] bg-[#080A0F]">
      {/* Ambient accent wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(circle at 82% 20%, rgba(217,169,89,0.16), transparent 58%)',
        }}
      />

      {variant === 'healthcare' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 420 144"
          className="h-full w-full"
          fill="none"
        >
          <path
            d="M0 104H94L114 78L134 118L158 46L180 104H260L280 86L298 104H420"
            stroke="#D9A959"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
          <rect
            x="26"
            y="24"
            width="112"
            height="42"
            rx="8"
            fill="#0F141F"
            stroke="#D9A959"
            strokeOpacity="0.28"
          />
          <line x1="40" y1="39" x2="96" y2="39" stroke="#F5F7FA" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="51" x2="118" y2="51" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <rect
            x="294"
            y="24"
            width="98"
            height="54"
            rx="10"
            fill="#0F141F"
            stroke="#D9A959"
            strokeOpacity="0.35"
          />
          <path d="M343 39V63M331 51H355" stroke="#E5B966" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="158" cy="46" r="3.5" fill="#F3CE82" />
        </svg>
      ) : null}

      {variant === 'management' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 420 144"
          className="h-full w-full"
          fill="none"
        >
          {/* Multi-stage role isolation diagram */}
          <rect x="155" y="20" width="110" height="30" rx="7" fill="#0F141F" stroke="#E5B966" strokeOpacity="0.55" />
          <line x1="175" y1="35" x2="245" y2="35" stroke="#F3CE82" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />

          <path d="M210 50V72M210 72H88V92M210 72V92M210 72H332V92" stroke="#D9A959" strokeOpacity="0.4" strokeWidth="1.4" />

          <rect x="40" y="92" width="96" height="30" rx="7" fill="#0F141F" stroke="white" strokeOpacity="0.16" />
          <rect x="162" y="92" width="96" height="30" rx="7" fill="#0F141F" stroke="#D9A959" strokeOpacity="0.32" />
          <rect x="284" y="92" width="96" height="30" rx="7" fill="#0F141F" stroke="white" strokeOpacity="0.16" />

          <circle cx="88" cy="92" r="3" fill="#D9A959" />
          <circle cx="210" cy="92" r="3" fill="#F3CE82" />
          <circle cx="332" cy="92" r="3" fill="#D9A959" />
        </svg>
      ) : null}

      {variant === 'transport' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 360 144"
          className="h-full w-full"
          fill="none"
        >
          {/* Smart GPS transit route vector */}
          <path
            d="M28 112 C 92 112, 98 44, 174 52 C 238 58, 248 98, 326 36"
            stroke="#D9A959"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <circle cx="28" cy="112" r="5" fill="#0F141F" stroke="#F3CE82" strokeWidth="2" />
          <circle cx="174" cy="52" r="6" fill="#D9A959" fillOpacity="0.25" stroke="#E5B966" strokeWidth="2" />
          <circle cx="326" cy="36" r="5" fill="#F3CE82" />
          <circle cx="326" cy="36" r="12" stroke="#D9A959" strokeOpacity="0.3" />
          <rect x="24" y="22" width="96" height="32" rx="7" fill="#0F141F" stroke="white" strokeOpacity="0.14" />
          <line x1="38" y1="34" x2="88" y2="34" stroke="#E5B966" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <line x1="38" y1="43" x2="104" y2="43" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : null}

      {variant === 'vision' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 360 144"
          className="h-full w-full"
          fill="none"
        >
          {/* Computer Vision YOLO bounding box reticle */}
          <rect x="44" y="26" width="124" height="88" rx="6" stroke="#D9A959" strokeOpacity="0.45" strokeDasharray="4 4" />
          <path d="M44 42V26H60M152 26H168V42M168 98V114H152M60 114H44V98" stroke="#F3CE82" strokeWidth="2" />
          <rect x="44" y="14" width="70" height="14" rx="3" fill="#D9A959" fillOpacity="0.22" />
          <line x1="52" y1="21" x2="104" y2="21" stroke="#F3CE82" strokeWidth="1.8" strokeLinecap="round" />

          <rect x="206" y="42" width="110" height="66" rx="6" stroke="white" strokeOpacity="0.18" />
          <path d="M206 54V42H218M304 42H316V54M316 96V108H304M218 108H206V96" stroke="#D9A959" strokeWidth="1.8" />
          <circle cx="106" cy="70" r="14" stroke="#D9A959" strokeOpacity="0.35" />
          <circle cx="106" cy="70" r="3" fill="#E5B966" />
        </svg>
      ) : null}

      {variant === 'photobooth' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 360 144"
          className="h-full w-full"
          fill="none"
        >
          {/* Portrait & Landscape frames + QR code motif */}
          <rect x="40" y="22" width="76" height="100" rx="8" fill="#0F141F" stroke="#E5B966" strokeOpacity="0.5" />
          <rect x="48" y="30" width="60" height="72" rx="4" stroke="white" strokeOpacity="0.16" />
          <rect x="132" y="38" width="106" height="74" rx="8" fill="#0F141F" stroke="#D9A959" strokeOpacity="0.35" />
          <rect x="140" y="46" width="90" height="52" rx="4" stroke="white" strokeOpacity="0.14" />
          {/* Minimal QR grid */}
          <rect x="264" y="40" width="56" height="56" rx="8" fill="#0F141F" stroke="#D9A959" strokeOpacity="0.4" />
          <rect x="274" y="50" width="12" height="12" rx="2" stroke="#F3CE82" strokeWidth="1.6" />
          <rect x="298" y="50" width="12" height="12" rx="2" stroke="#F3CE82" strokeWidth="1.6" />
          <rect x="274" y="74" width="12" height="12" rx="2" stroke="#F3CE82" strokeWidth="1.6" />
          <rect x="298" y="74" width="5" height="5" fill="#E5B966" />
          <rect x="305" y="81" width="5" height="5" fill="#E5B966" />
        </svg>
      ) : null}

      {/* Top-left project index stamp */}
      <span className="absolute left-4 top-3 rounded-md border border-white/10 bg-[#07080B]/85 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#F3CE82] backdrop-blur-sm">
        PROJECT {number}
      </span>
    </div>
  );
}

function ProjectActionButton({
  link,
  primary,
}: {
  link: ProjectLink;
  primary: boolean;
}) {
  const Icon =
    link.kind === 'github'
      ? Github
      : link.kind === 'download'
        ? Download
        : link.kind === 'live'
          ? ArrowUpRight
          : ExternalLink;

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? 'btn-gold inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-[13px]'
          : 'inline-flex items-center gap-2 rounded-xl border border-[#D9A959]/35 bg-[#D9A959]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#F3CE82] transition-colors hover:border-[#E5B966] hover:bg-[#D9A959]/16 sm:text-[13px]'
      }
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{link.label}</span>
    </a>
  );
}

export function ProjectsSection() {
  const flagshipProjects = FEATURED_PROJECTS.filter((p) => p.featured);
  const coreProjects = FEATURED_PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Featured Projects"
            title="Production Platforms & Applied AI Systems"
            subtitle="Selected web platforms, mobile applications, and computer vision software built for real-world operational use."
          />

          <a
            href={PERSONAL_INFO.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82] lg:self-auto"
          >
            <Github className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
            <span>View GitHub Profile</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Row 1: Flagship Live Platforms (TABIBAK & CONNECT) */}
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {flagshipProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: idx * 0.08 }}
              className="scroll-mt-24"
            >
              <SpotlightCard
                as="article"
                className="flex h-full flex-col justify-between overflow-hidden"
              >
                <div>
                  <ProjectVisualBanner
                    variant={project.visualVariant}
                    number={project.number}
                  />

                  <div className="p-7 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9A959]">
                        {project.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live Deployment
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F7FA] sm:text-[1.7rem]">
                      {project.title}{' '}
                      <span className="font-normal text-[#8F9BB0]">
                        — {project.subtitle}
                      </span>
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#A8B3C5]">
                      {project.description}
                    </p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A959]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.015] px-7 py-5 sm:px-8">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.09] bg-[#0B0E15] px-2.5 py-1 font-mono text-[11px] text-[#E5B966]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.links.map((link, linkIdx) => (
                      <ProjectActionButton
                        key={link.href}
                        link={link}
                        primary={linkIdx === 0}
                      />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Row 2: Wasalni, Urban AI Guardian, Photo Booth */}
        <div className="mt-7 grid gap-7 lg:grid-cols-3">
          {coreProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="scroll-mt-24"
            >
              <SpotlightCard
                as="article"
                className="flex h-full flex-col justify-between overflow-hidden"
              >
                <div>
                  <ProjectVisualBanner
                    variant={project.visualVariant}
                    number={project.number}
                  />

                  <div className="p-6 sm:p-7">
                    {project.type ? (
                      <span className="inline-flex rounded-md border border-[#D9A959]/30 bg-[#D9A959]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#F3CE82]">
                        {project.type}
                      </span>
                    ) : null}

                    <h3 className="mt-3 font-display text-xl font-bold text-[#F5F7FA]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#9AA6BA]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#A8B3C5]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D9A959]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/[0.07] bg-white/[0.015] p-6 sm:px-7">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#0B0E15] px-2.5 py-1 font-mono text-[11px] text-[#D9A959]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {project.links.map((link, linkIdx) => (
                      <ProjectActionButton
                        key={link.href}
                        link={link}
                        primary={linkIdx === 0}
                      />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Additional AI & Computer Vision Projects */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <FolderGit2 className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#CBD5E1]">
              Additional AI &amp; NLP Projects
            </h3>
            <span className="h-px flex-1 bg-white/[0.07]" />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {ADDITIONAL_PROJECTS.map((item, idx) => (
              <motion.div
                key={item.id}
                id={`project-${item.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="scroll-mt-24"
              >
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-base font-semibold text-[#F5F7FA]">
                        {item.title}
                      </h4>
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${item.title} repository on GitHub`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#9AA6BA]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.08] bg-[#0B0E15] px-2 py-0.5 font-mono text-[10.5px] text-[#C8B282]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#E5B966] hover:text-[#FFF0CE]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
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
