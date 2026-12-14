import Reveal from './Reveal';

export function SectionHeading({ id, eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';
  return (
    <Reveal className={`mb-12 flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
          <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-violet-400 to-transparent" />
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-slate-400">{description}</p>}
    </Reveal>
  );
}

export default function Section({ id, className = '', children, labelledBy }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
