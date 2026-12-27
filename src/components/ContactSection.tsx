import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CV_FILENAME, CV_URL, PERSONAL_INFO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard is restricted
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanSubject =
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      message.trim(),
    ].filter(Boolean);

    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n\n'))}`;

    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let’s Connect & Build Together"
          subtitle="Open to AI Engineering, Applied AI, Full-Stack Development, and Software Engineering opportunities — remote or in Egypt."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Primary Email Card */}
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9A959]/35 bg-[#D9A959]/10">
                    <Mail className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block break-all font-display text-sm font-semibold text-[#F5F7FA] transition-colors hover:text-[#F3CE82] sm:text-base"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-[#B6C0D0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            {/* LinkedIn */}
            <a
              href={PERSONAL_INFO.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <SpotlightCard className="group p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition-colors group-hover:border-[#D9A959]/40 group-hover:bg-[#D9A959]/10">
                      <Linkedin className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-[#F3CE82]">
                        {PERSONAL_INFO.linkedin.display}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#7A8599] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F3CE82]"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightCard>
            </a>

            {/* GitHub */}
            <a
              href={PERSONAL_INFO.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <SpotlightCard className="group p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition-colors group-hover:border-[#D9A959]/40 group-hover:bg-[#D9A959]/10">
                      <Github className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                        GitHub
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-[#F3CE82]">
                        {PERSONAL_INFO.github.display}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#7A8599] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F3CE82]"
                    aria-hidden="true"
                  />
                </div>
              </SpotlightCard>
            </a>

            {/* Location & CV */}
            <SpotlightCard className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <MapPin className="h-5 w-5 text-[#E5B966]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A8599]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F7FA]">
                      {PERSONAL_INFO.location} · Open to Remote
                    </p>
                  </div>
                </div>

                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9A959]/35 bg-[#D9A959]/10 px-3 py-2 text-xs font-semibold text-[#F3CE82] transition-colors hover:bg-[#D9A959]/20"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CV PDF</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Direct Email Composer (Static Mailto, Zero Backend Needed) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F7FA] sm:text-2xl">
                    Send a Direct Message
                  </h3>
                  <p className="mt-1 text-sm text-[#9AA6BA]">
                    Draft your message below to open your email app pre-addressed to{' '}
                    <span className="text-[#E5B966]">{PERSONAL_INFO.email}</span>.
                  </p>
                </div>
              </div>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9AA6BA]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or Collaborator"
                      className="w-full rounded-xl border border-white/10 bg-[#080A0F] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#5E697E] transition-colors focus:border-[#D9A959]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9AA6BA]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="AI & Software Engineering Opportunity"
                      className="w-full rounded-xl border border-white/10 bg-[#080A0F] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#5E697E] transition-colors focus:border-[#D9A959]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9AA6BA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, project, or collaboration..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080A0F] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#5E697E] transition-colors focus:border-[#D9A959]/60 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose in Email App</span>
                  </button>

                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                      'Opportunity for Kirlos Ayad'
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#D9A959]/45 hover:text-[#F3CE82]"
                  >
                    <Mail className="h-4 w-4 text-[#D9A959]" aria-hidden="true" />
                    <span>Direct Email Link</span>
                  </a>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
