import type { ReactNode } from "react";

/** Labels with their values, one per line. */
export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="border-t border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <dt className="text-mute">{label}</dt>
          <dd className="min-w-0 font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
