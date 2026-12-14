/** Neutral placeholder used where an image has not been added yet. */
export default function Placeholder({ icon: Icon, label, hint, className = '' }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 text-center ${className}`}
      role="img"
      aria-label={label}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-600/20 blur-2xl" />
      {Icon && (
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
      )}
      {label && <span className="relative px-4 text-xs font-medium text-slate-400">{label}</span>}
      {hint && <span className="relative px-4 text-[11px] text-slate-500">{hint}</span>}
    </div>
  );
}
