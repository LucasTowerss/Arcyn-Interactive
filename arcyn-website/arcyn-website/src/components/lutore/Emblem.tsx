/** LuTore's mark: a disc with its opening set off the middle, so the ring carries more on one side. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path fillRule="evenodd" fill="currentColor" d="M32 3a29 29 0 1 0 0 58 29 29 0 0 0 0-58Zm8.5 11.5a17.5 17.5 0 1 1 0 35 17.5 17.5 0 0 1 0-35Z" />
    </svg>
  );
}
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Emblem className="size-7 shrink-0" />
      <span className="text-[1.1875rem] font-semibold tracking-[-0.015em]">LuTore Corp.</span>
    </span>
  );
}

/** The mark carried further: many circles held by one ring, each touching the next. */
export function Torus({ className }: { className?: string }) {
  const n = 72;
  return (
    <svg viewBox="-410 -410 820 820" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const near = (1 + Math.cos(a - 0.5)) / 2;
        const r = 92 + near * 92;
        return <circle key={i} cx={(Math.cos(a) * 214).toFixed(1)} cy={(Math.sin(a) * 214).toFixed(1)} r={r.toFixed(1)} strokeWidth="1" strokeOpacity={(0.22 + near * 0.5).toFixed(2)} />;
      })}
    </svg>
  );
}
