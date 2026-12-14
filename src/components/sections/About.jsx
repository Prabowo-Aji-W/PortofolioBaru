import { Award, Code2, FolderKanban, GraduationCap, Users } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import { profile } from '../../data/profile';
import { resolveStat } from '../../utils/stats';
import { useI18n } from '../../i18n';

const statIcons = {
  projects: FolderKanban,
  technologies: Code2,
  certificates: Award,
  organizations: Users,
};

export default function About() {
  const { t, l } = useI18n();
  const { education } = profile;

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title" eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5">
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-base leading-relaxed text-slate-300 sm:text-[17px]">{l(paragraph)}</p>
            </Reveal>
          ))}
        </div>

        <div className="space-y-5">
          <Reveal className="glass rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <GraduationCap aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">{t('about.educationLabel')}</p>
                <p className="mt-1 font-semibold text-white">{education.degree}</p>
                <p className="text-sm text-slate-400">
                  {education.university} ({education.shortName})
                </p>
                <p className="text-sm text-slate-400">{education.faculty}</p>
                <p className="mt-3 inline-flex rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                  {t('about.concentrationLabel')}: {education.concentration}
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="grid grid-cols-2 gap-4">
            {profile.stats.map((stat, i) => {
              const Icon = statIcons[stat.source] ?? FolderKanban;
              const value = resolveStat(stat);
              return (
                <Reveal as="li" key={stat.label} delay={0.05 * i} className="glass card-hover rounded-2xl p-5">
                  <Icon aria-hidden="true" className="h-5 w-5 text-violet-300" />
                  <p className={`mt-3 text-2xl font-bold ${value ? 'text-white' : 'text-slate-600'}`}>
                    {value ?? '—'}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-slate-400">{l(stat.label)}</p>
                  {!value && <p className="mt-1 text-[11px] text-slate-600">{t('about.statPlaceholder')}</p>}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
