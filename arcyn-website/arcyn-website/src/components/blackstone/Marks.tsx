/** BlackStone's mark: one basalt column seen from above, split by a fault and shifted along it. */
export function Fault({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M2.5 32 17.2 6.5h20.6L16.7 56.8Z" />
      <path d="M45.4 9.4 60.6 35.8 46.4 60.4H24.1Z" />
    </svg>
  );
}
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <Fault className="size-8 shrink-0" />
      <span className="slab text-[1.0625rem] leading-none font-[750] tracking-[-0.02em]">BlackStone Mechanics</span>
    </span>
  );
}
/** InnerRock's mark: the column again, closed, with the core left standing. */
export function Core({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M2.5 32 17.25 6.5h29.5L61.5 32 46.75 57.5h-29.5Zm9.2 0 10.2 17.6h20.2L52.3 32 42.1 14.4H21.9Z" fill="currentColor" fillRule="evenodd" />
      <path d="M21 32l5.5-9.5h11L43 32l-5.5 9.5h-11Z" fill="#b9c443" />
    </svg>
  );
}

const hash = (n: number) => { const s = Math.sin(n * 91.7) * 4375.85; return s - Math.floor(s); };
/** Where light ends and stone begins: the tops of columns in a row. */
export function Skyline({ seed = 1, flip, className }: { seed?: number; flip?: boolean; className?: string }) {
  const n = 40;
  let d = "M0 100";
  for (let i = 0; i < n; i++) {
    const y = (18 + 74 * (0.5 + 0.5 * Math.sin(i * 0.33 + seed * 2.1)) * (0.45 + 0.55 * hash(i + seed * 50))).toFixed(1), x = (i * 100) / n, w = 100 / n;
    d += `L${x.toFixed(2)} ${y}L${(x + w).toFixed(2)} ${y}`;
  }
  return <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`block h-10 w-full md:h-16 ${flip ? "rotate-180" : ""} ${className ?? ""}`}><path d={`${d}L100 100Z`} fill="var(--stone)" /></svg>;
}
