import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Terminal as TerminalIcon, RotateCcw } from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  LANGUAGES,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolio';

type TerminalLine =
  | {
      id: string;
      kind: 'command' | 'info' | 'gold' | 'muted' | 'success';
      text: string;
    }
  | {
      id: string;
      kind: 'keyval';
      label: string;
      value: string;
    }
  | {
      id: string;
      kind: 'project';
      index: string;
      slug: string;
      summary: string;
      highlight?: boolean;
    };

const QUICK_COMMANDS = ['whoami', 'skills', 'projects', 'experience', 'education', 'help'] as const;

function buildInitialLines(): TerminalLine[] {
  return [
    { id: 'init-1', kind: 'command', text: 'cat profile.json' },
    { id: 'init-2', kind: 'keyval', label: 'engineer', value: `"${PERSONAL_INFO.fullName}"` },
    { id: 'init-3', kind: 'keyval', label: 'role', value: `"${PERSONAL_INFO.title}"` },
    { id: 'init-4', kind: 'keyval', label: 'location', value: `"${PERSONAL_INFO.location}"` },
    {
      id: 'init-5',
      kind: 'keyval',
      label: 'degree',
      value: `"B.Tech AI · ${EDUCATION.abbreviation} (${EDUCATION.score} Honors)"`,
    },
    {
      id: 'init-6',
      kind: 'keyval',
      label: 'focus',
      value: '["Applied AI", "Full-Stack", "Python", "Agentic AI"]',
    },
    { id: 'init-7', kind: 'command', text: 'ls ./featured-projects' },
    {
      id: 'init-8',
      kind: 'project',
      index: '01',
      slug: 'tabibak/',
      summary: 'Next.js · Healthcare Platform (Live)',
      highlight: true,
    },
    {
      id: 'init-9',
      kind: 'project',
      index: '02',
      slug: 'connect/',
      summary: 'Next.js · Church Management (Live)',
      highlight: true,
    },
    {
      id: 'init-10',
      kind: 'project',
      index: '03',
      slug: 'wasalni/',
      summary: 'Flutter · Smart Transportation (Grad)',
    },
    {
      id: 'init-11',
      kind: 'project',
      index: '04',
      slug: 'urban-ai-guardian/',
      summary: 'YOLO + FastAPI · Vision Monitor (DEPI)',
    },
    {
      id: 'init-12',
      kind: 'project',
      index: '05',
      slug: 'photo-booth/',
      summary: 'Flutter + Python/OpenCV · Mobile/Desktop',
    },
    {
      id: 'init-13',
      kind: 'muted',
      text: 'Type "help" or click a command below to inspect CV details.',
    },
  ];
}

function executeCommand(rawCmd: string, seq: number): TerminalLine[] | 'CLEAR' {
  const cmd = rawCmd.trim().toLowerCase();
  const prefix = `out-${seq}`;

  if (cmd === 'clear' || cmd === 'cls') {
    return 'CLEAR';
  }

  switch (cmd) {
    case 'help':
      return [
        { id: `${prefix}-1`, kind: 'gold', text: 'Available commands (sourced from Kirlos_Ayad_CV.pdf):' },
        { id: `${prefix}-2`, kind: 'keyval', label: 'whoami', value: 'Professional summary & identity' },
        { id: `${prefix}-3`, kind: 'keyval', label: 'skills', value: 'Technical skills across all 5 CV domains' },
        { id: `${prefix}-4`, kind: 'keyval', label: 'projects', value: 'Featured & additional engineering projects' },
        { id: `${prefix}-5`, kind: 'keyval', label: 'experience', value: 'Remote AI engineering roles (2024–2025)' },
        { id: `${prefix}-6`, kind: 'keyval', label: 'education', value: 'HITU B.Tech AI degree & honors score' },
        { id: `${prefix}-7`, kind: 'keyval', label: 'training', value: 'DEPI, ITIDA/Sprints, MaharaTech & Udemy' },
        { id: `${prefix}-8`, kind: 'keyval', label: 'languages', value: 'Spoken & written language proficiency' },
        { id: `${prefix}-9`, kind: 'keyval', label: 'contact', value: 'Email, LinkedIn & GitHub endpoints' },
        { id: `${prefix}-10`, kind: 'keyval', label: 'clear', value: 'Reset terminal output' },
      ];

    case 'whoami':
    case 'about':
      return [
        { id: `${prefix}-1`, kind: 'gold', text: `${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.title}` },
        { id: `${prefix}-2`, kind: 'info', text: PERSONAL_INFO.aboutSummary },
        { id: `${prefix}-3`, kind: 'success', text: `Status: ${PERSONAL_INFO.availability} (${PERSONAL_INFO.location})` },
      ];

    case 'skills':
      return SKILL_CATEGORIES.map((category, idx) => ({
        id: `${prefix}-${idx}`,
        kind: 'keyval' as const,
        label: category.shortLabel,
        value: category.skills
          .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
          .join(', '),
      }));

    case 'projects':
      return [
        ...FEATURED_PROJECTS.map((project, idx) => ({
          id: `${prefix}-f-${idx}`,
          kind: idx < 2 ? ('gold' as const) : ('info' as const),
          text: `[${project.number}] ${project.title} — ${project.subtitle} (${project.technologies.join(', ')})`,
        })),
        {
          id: `${prefix}-more`,
          kind: 'muted',
          text: `Additional: ${ADDITIONAL_PROJECTS.map((p) => p.title).join(' | ')}`,
        },
      ];

    case 'experience':
    case 'exp':
      return EXPERIENCE_ITEMS.flatMap((exp, idx) => [
        {
          id: `${prefix}-e-${idx}-h`,
          kind: 'gold' as const,
          text: `${exp.company} — ${exp.role} (${exp.location}, ${exp.period})`,
        },
        ...exp.responsibilities.map((item, rIdx) => ({
          id: `${prefix}-e-${idx}-r-${rIdx}`,
          kind: 'info' as const,
          text: `  • ${item}`,
        })),
      ]);

    case 'education':
    case 'edu':
      return [
        { id: `${prefix}-1`, kind: 'gold', text: EDUCATION.degree },
        { id: `${prefix}-2`, kind: 'info', text: `${EDUCATION.institution} (${EDUCATION.period})` },
        {
          id: `${prefix}-3`,
          kind: 'success',
          text: `Grade: ${EDUCATION.grade} · Overall Score: ${EDUCATION.score}`,
        },
      ];

    case 'training':
    case 'certs':
    case 'certifications':
      return CERTIFICATIONS.map((cert, idx) => ({
        id: `${prefix}-c-${idx}`,
        kind: 'info' as const,
        text: `• ${cert.issuer} — ${cert.title} (${cert.period})`,
      }));

    case 'languages':
    case 'lang':
      return LANGUAGES.map((lang, idx) => ({
        id: `${prefix}-l-${idx}`,
        kind: 'keyval' as const,
        label: lang.name,
        value: lang.proficiency,
      }));

    case 'contact':
      return [
        { id: `${prefix}-1`, kind: 'keyval', label: 'email', value: PERSONAL_INFO.email },
        { id: `${prefix}-2`, kind: 'keyval', label: 'linkedin', value: PERSONAL_INFO.linkedin.display },
        { id: `${prefix}-3`, kind: 'keyval', label: 'github', value: PERSONAL_INFO.github.display },
        { id: `${prefix}-4`, kind: 'keyval', label: 'location', value: PERSONAL_INFO.location },
      ];

    default:
      return [
        {
          id: `${prefix}-err`,
          kind: 'muted',
          text: `Command not recognized: "${rawCmd.trim()}". Try "help", "skills", "projects", or "experience".`,
        },
      ];
  }
}

export function InteractiveTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(() => buildInitialLines());
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const seqRef = useRef(0);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const container = outputRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    seqRef.current += 1;
    const seq = seqRef.current;
    const result = executeCommand(trimmed, seq);

    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);
    setInputValue('');

    if (result === 'CLEAR') {
      setLines([
        {
          id: `cleared-${seq}`,
          kind: 'muted',
          text: 'Terminal cleared. Type "help" or click a quick command below.',
        },
      ]);
      return;
    }

    setLines((prev) => [
      ...prev.slice(-36),
      { id: `cmd-${seq}`, kind: 'command', text: trimmed },
      ...result,
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(inputValue);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInputValue(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    }
  };

  const handleReset = () => {
    setLines(buildInitialLines());
    setInputValue('');
    setHistoryIndex(-1);
  };

  return (
    <div className="relative">
      {/* Subtle architectural gold glow behind terminal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-br from-[#D9A959]/25 via-transparent to-[#D9A959]/10 opacity-75 blur-md"
      />

      <div
        onClick={() => inputRef.current?.focus()}
        className="relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0A0D14]/95 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl"
      >
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0F131D]/90 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E56B6F]/85" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E5B966]/85" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4ADE80]/80" />
            <div className="ml-2 flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-[#9AA6BA]">
              <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#E5B966]" aria-hidden="true" />
              <span className="truncate">kirlos@ai-studio:~/portfolio</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-md border border-[#D9A959]/25 bg-[#D9A959]/10 px-2 py-0.5 font-mono text-[10px] text-[#F3CE82] sm:inline-block">
              interactive
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleReset();
              }}
              aria-label="Reset terminal output"
              title="Reset terminal"
              className="rounded-md p-1 text-[#8B97AB] transition-colors hover:bg-white/[0.06] hover:text-[#F3CE82]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div
          ref={outputRef}
          aria-live="polite"
          className="h-[310px] space-y-1.5 overflow-x-hidden overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed sm:h-[340px] sm:px-5 sm:text-[12.5px]"
        >
          {lines.map((line) => {
            if (line.kind === 'command') {
              return (
                <div key={line.id} className="flex items-center gap-2 pt-1.5 first:pt-0">
                  <span className="select-none text-[#E5B966]">❯</span>
                  <span className="font-medium text-[#F5F7FA]">{line.text}</span>
                </div>
              );
            }

            if (line.kind === 'keyval') {
              return (
                <div key={line.id} className="flex flex-wrap gap-x-2 pl-4">
                  <span className="text-[#8E9BB0]">{line.label}:</span>
                  <span className="text-[#E7ECF4] break-words">{line.value}</span>
                </div>
              );
            }

            if (line.kind === 'project') {
              return (
                <div
                  key={line.id}
                  className="flex flex-col pl-4 sm:flex-row sm:items-baseline sm:gap-3"
                >
                  <span
                    className={`shrink-0 sm:w-44 ${
                      line.highlight ? 'text-[#F3CE82]' : 'text-[#E7ECF4]'
                    }`}
                  >
                    <span className="mr-2 text-[#6F7B91]">{line.index}</span>
                    {line.slug}
                  </span>
                  <span
                    className={
                      line.highlight ? 'text-[#E6C57E]/90' : 'text-[#A6B1C4]'
                    }
                  >
                    {line.summary}
                  </span>
                </div>
              );
            }

            if (line.kind === 'gold') {
              return (
                <div key={line.id} className="pl-4 text-[#F3CE82] whitespace-pre-wrap">
                  {line.text}
                </div>
              );
            }

            if (line.kind === 'success') {
              return (
                <div key={line.id} className="pl-4 text-emerald-300/90">
                  {line.text}
                </div>
              );
            }

            if (line.kind === 'muted') {
              return (
                <div key={line.id} className="pl-4 pt-1 text-[11.5px] text-[#78849A]">
                  # {line.text}
                </div>
              );
            }

            return (
              <div key={line.id} className="pl-4 text-[#C2CCDC] whitespace-pre-wrap">
                {line.text}
              </div>
            );
          })}
        </div>

        {/* Interactive Input Line */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/[0.07] bg-[#080A0F]/95 px-4 py-2.5 font-mono text-xs sm:px-5"
        >
          <span className="select-none text-[#E5B966]">kirlos$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Run command (e.g. skills, projects, experience)..."
            aria-label="Interactive developer terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[#F5F7FA] placeholder:text-[#5E697E] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md border border-[#D9A959]/30 bg-[#D9A959]/10 px-2.5 py-1 text-[11px] font-medium text-[#F3CE82] transition-colors hover:bg-[#D9A959]/20"
          >
            Run
          </button>
        </form>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] bg-[#0D1018]/90 px-4 py-2.5 sm:px-5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[#6F7B91]">
            Quick:
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#B6C0D0] transition-all hover:border-[#D9A959]/45 hover:bg-[#D9A959]/10 hover:text-[#F3CE82]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
