export default function Tag({ children, tone = 'default' }) {
  const tones = {
    default: 'border-white/10 bg-white/[0.04] text-slate-300',
    accent: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
