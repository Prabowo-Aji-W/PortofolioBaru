import { profile } from '../../data/profile';

export default function Logo({ className = '' }) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 to-ink-800 text-sm font-bold tracking-wider text-violet-200 shadow-glow ${className}`}
    >
      {profile.initials}
    </span>
  );
}
