import { Building2, GraduationCap, Users } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import Tag from '../ui/Tag';
import { education, organizations } from '../../data/experiences';
import { useI18n } from '../../i18n';

function TimelineItem({ entry, icon: Icon, index }) {
  const { l } = useI18n();
  return (
    <Reveal as="li" delay={index * 0.06} className="relative pl-12 sm:pl-14">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/30 bg-ink-800 text-violet-300 shadow-glow sm:h-10 sm:w-10"
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </span>
      <div className="glass card-hover rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h4 className="font-semibold text-white">{l(entry.title)}</h4>
          {entry.period && <span className="text-xs font-medium text-violet-300">{entry.period}</span>}
        </div>
        {entry.organization && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
            <Building2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            {l(entry.organization)}
          </p>
        )}
        {entry.detail && <p className="mt-0.5 text-sm text-slate-500">{l(entry.detail)}</p>}
        {entry.description && <p className="mt-3 text-sm leading-relaxed text-slate-300">{l(entry.description)}</p>}
        {entry.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <Tag key={tag} tone="accent">
                {l(tag)}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Timeline({ title, entries, icon }) {
  return (
    <div>
      <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
        {title}
      </h3>
      <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-[17px] before:top-4 before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-violet-400/20 before:to-transparent sm:before:left-[19px]">
        {entries.map((entry, i) => (
          <TimelineItem key={entry.id} entry={entry} icon={icon} index={i} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const { t } = useI18n();
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading id="experience-title" eyebrow={t('experience.eyebrow')} title={t('experience.title')} />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
        <Timeline title={t('experience.education')} entries={education} icon={GraduationCap} />
        <Timeline title={t('experience.organizations')} entries={organizations} icon={Users} />
      </div>
    </Section>
  );
}
