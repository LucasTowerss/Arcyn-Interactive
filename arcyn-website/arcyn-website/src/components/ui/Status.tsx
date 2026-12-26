import { STATUS, type Status } from "@/content/types";
import { cx } from "@/lib/format";

const DOT: Record<Status, string> = { available: "bg-[#5fd38a]", "early-access": "bg-[#5fd38a]", "in-development": "bg-[#ffcf6b]", "coming-soon": "border-2 border-mute" };

export function StatusLabel({ status, className }: { status: Status; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap", className)}>
      <span className={cx("size-2.5 rounded-full", DOT[status])} aria-hidden="true" />
      {STATUS[status].label}
    </span>
  );
}
