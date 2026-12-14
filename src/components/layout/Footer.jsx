import { ArrowUp } from 'lucide-react';
import Logo from '../ui/Logo';
import SocialLinks from '../ui/SocialLinks';
import { profile } from '../../data/profile';
import { useI18n } from '../../i18n';

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
          <Logo />
          <div>
            <p className="font-semibold text-white">{profile.name}</p>
            <p className="text-sm text-slate-500">{profile.role}</p>
          </div>
        </div>
        <SocialLinks includeEmail />
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-6 text-center text-xs text-slate-500 sm:flex-row sm:justify-between sm:px-8 sm:text-left">
          <p>
            © {year} {profile.name}. {t('footer.rights')}
          </p>
          <p>
            {t('footer.credit')} <span className="text-violet-300">{profile.name}</span>
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-slate-400 transition hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}
