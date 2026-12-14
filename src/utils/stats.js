import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { certificates } from '../data/certificates';
import { organizations } from '../data/experiences';

const counters = {
  projects: () => projects.length,
  technologies: () =>
    new Set(skillCategories.flatMap((c) => c.items.map((i) => (typeof i === 'string' ? i : i.name)))).size,
  certificates: () => certificates.length,
  organizations: () => organizations.length,
};

/** Returns the display value of a stat, or null when it has not been filled in. */
export function resolveStat(stat) {
  if (stat.value === 'auto') return counters[stat.source] ? String(counters[stat.source]()) : null;
  if (stat.value === null || stat.value === undefined || stat.value === '') return null;
  return String(stat.value);
}
