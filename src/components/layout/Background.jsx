/** Fixed, decorative page background: soft gradients plus a faint grid. */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,27,75,0.55),transparent_60%)]" />
      <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[120px] motion-safe:animate-drift" />
      <div className="absolute -right-40 top-[30%] h-[480px] w-[480px] rounded-full bg-indigo-800/25 blur-[120px] motion-safe:animate-drift [animation-delay:-6s]" />
      <div className="absolute bottom-[-15%] left-[20%] h-[420px] w-[420px] rounded-full bg-fuchsia-900/15 blur-[120px] motion-safe:animate-drift [animation-delay:-12s]" />
      <div className="bg-grid absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence baseFrequency=%220.8%22 numOctaves=%222%22/></filter><rect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22 opacity=%220.035%22/></svg>')]" />
    </div>
  );
}
