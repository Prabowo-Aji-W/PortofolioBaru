import { forwardRef, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, BrainCircuit, ExternalLink, FlaskConical, Github, Workflow } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Tag from '../ui/Tag';
import SmartImage from '../ui/SmartImage';
import Placeholder from '../ui/Placeholder';
import { PROJECT_CATEGORIES, projects } from '../../data/projects';
import { useI18n } from '../../i18n';

const categoryIcons = {
  'Data Analytics': BarChart3,
  'Machine Learning': BrainCircuit,
  'Data Engineering': Workflow,
  Research: FlaskConical,
};

// forwardRef is required because AnimatePresence (popLayout) measures each card.
const ProjectCard = forwardRef(function ProjectCard({ project }, ref) {
  const { t, l } = useI18n();
  const Icon = categoryIcons[project.categories[0]] ?? BarChart3;
  const titleId = `project-${project.id}`;

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      aria-labelledby={titleId}
      className={`glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/40 hover:shadow-glow ${
        project.featured ? 'ring-1 ring-violet-400/30' : ''
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]">
        <SmartImage
          src={project.image}
          alt={`Preview of ${l(project.title)}`}
          width="1200"
          height="750"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          fallback={
            <Placeholder
              icon={Icon}
              label={t('projects.previewPlaceholder')}
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          }
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-white/10 bg-ink-950/75 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 id={titleId} className="text-lg font-semibold leading-snug text-white transition-colors group-hover:text-violet-100">
          {l(project.title)}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{l(project.description)}</p>

        <p className="sr-only">{t('projects.techLabel')}:</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Tag tone="accent">{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button
            href={project.github}
            external
            size="sm"
            variant="secondary"
            icon={Github}
            disabledLabel={`${t('projects.github')} · ${t('common.comingSoon')}`}
            aria-label={`${t('projects.github')}: ${l(project.title)}`}
          >
            {t('projects.github')}
          </Button>
          <Button
            href={project.demo}
            external
            size="sm"
            variant="primary"
            icon={ExternalLink}
            disabledLabel={`${t('projects.demo')} · ${t('common.notAvailable')}`}
            aria-label={`${t('projects.demo')}: ${l(project.title)}`}
          >
            {t('projects.demo')}
          </Button>
        </div>
      </div>
    </motion.article>
  );
});

export default function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState(PROJECT_CATEGORIES[0]);

  const visible = useMemo(
    () => (filter === PROJECT_CATEGORIES[0] ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow={t('projects.eyebrow')}
        title={t('projects.title')}
        description={t('projects.description')}
      />

      <Reveal>
        <div role="group" aria-label={t('projects.filterLabel')} className="-mx-5 mb-10 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          <div className="inline-flex gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5">
            {PROJECT_CATEGORIES.map((category) => {
              const selected = filter === category;
              const count =
                category === PROJECT_CATEGORIES[0]
                  ? projects.length
                  : projects.filter((p) => p.categories.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={selected}
                  className={`relative min-h-10 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    selected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 shadow-[0_8px_24px_-10px_rgba(139,92,246,0.8)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {category} <span className={selected ? 'text-violet-100' : 'text-slate-600'}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
      {visible.length === 0 && <p className="text-center text-slate-500">{t('projects.empty')}</p>}
    </Section>
  );
}
