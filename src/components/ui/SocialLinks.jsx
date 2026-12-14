import { Github, Linkedin, Mail } from 'lucide-react';
import { socialLinks, email } from '../../data/socialLinks';
import { isAvailable, mailto } from '../../utils/links';
import { useI18n } from '../../i18n';

const icons = { github: Github, linkedin: Linkedin, mail: Mail };

/** Icon row of social links. Links that are not set yet are shown disabled. */
export default function SocialLinks({ includeEmail = false, className = '' }) {
  const { t } = useI18n();
  const links = includeEmail
    ? [...socialLinks, { id: 'email', label: 'Email', icon: 'mail', url: mailto(email) }]
    : socialLinks;

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((link) => {
        const Icon = icons[link.icon] ?? Mail;
        const available = isAvailable(link.url);
        const common =
          'flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400';
        return (
          <li key={link.id}>
            {available ? (
              <a
                href={link.url}
                target={link.icon === 'mail' ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                className={`${common} border-white/10 bg-white/[0.04] text-slate-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-200`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${link.label}: ${t('common.notAvailable')}`}
                title={`${link.label}: ${t('common.notAvailable')}`}
                className={`${common} cursor-not-allowed border-dashed border-white/10 text-slate-600`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
