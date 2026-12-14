import { BarChart3, BrainCircuit, Code2, Database, LineChart, Workflow } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import { skillCategories } from '../../data/skills';
import { useI18n } from '../../i18n';

const icons = {
  code: Code2,
  chart: BarChart3,
  brain: BrainCircuit,
  trend: LineChart,
  pipeline: Workflow,
  database: Database,
};

export default function Skills() {
  const { t, l } = useI18n();
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow={t('skills.eyebrow')}
        title={t('skills.title')}
        description={t('skills.description')}
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => {
          const Icon = icons[category.icon] ?? Code2;
          return (
            <Reveal as="li" key={category.id} delay={(i % 3) * 0.06} className="glass card-hover group rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-indigo-500/10 text-violet-200 ring-1 ring-inset ring-violet-400/20 transition group-hover:from-violet-500/40">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{l(category.title)}</h3>
                  <p className="text-xs text-slate-500">
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </p>
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const name = typeof skill === 'string' ? skill : skill.name;
                  const level = typeof skill === 'string' ? null : skill.level;
                  return (
                    <li
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200 transition hover:border-violet-400/40 hover:bg-violet-500/10"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      {name}
                      {level && (
                        <span className="rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200">
                          {level}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
