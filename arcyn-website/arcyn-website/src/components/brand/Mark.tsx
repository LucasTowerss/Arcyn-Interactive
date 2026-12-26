/**
 * The ARCYN mark: an A rising from behind a horizon. The same geometry is used by the launcher,
 * by the icons in `src/app` and by the field on the home page.
 */
export const MARK = {
  box: [8, 6, 48, 48] as const,
  peak: "M11 57 32 14 53 57",
  horizon: "M11.05 53.03A32.6 32.6 0 0 1 52.95 53.03",
};

/** Shared by every copy of the mark on a page. The layout draws it once. */
export function MarkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="mark-fill" x1="14" y1="48" x2="48" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#795cff" />
          <stop offset="0.5" stopColor="#477bff" />
          <stop offset="1" stopColor="#5cc8ff" />
        </linearGradient>
        <mask id="mark-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <circle cx="32" cy="78" r="38.5" fill="#000" />
        </mask>
      </defs>
    </svg>
  );
}

export function Mark({ className, mono }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox={MARK.box.join(" ")} className={className} aria-hidden="true" fill="none">
      <path d={MARK.peak} stroke={mono ? "currentColor" : "url(#mark-fill)"} strokeWidth="7.5" strokeLinejoin="round" mask="url(#mark-cut)" />
      <path d={MARK.horizon} stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Mark className="size-8 shrink-0" />
      <span className="text-[1.1875rem] leading-none tracking-[0.13em] [font-stretch:125%] font-extrabold">ARCYN</span>
    </span>
  );
}
