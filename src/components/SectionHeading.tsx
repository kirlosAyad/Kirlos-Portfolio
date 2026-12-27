import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#E5B966] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#D9A959]/70">{index}</span>
        <span className="h-px w-6 bg-gradient-to-r from-[#D9A959] to-transparent" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3.5 text-base leading-relaxed text-[#9AA6BA]">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
