import type { ReactNode } from "react";

/** Next.js renders this again for every page, which is what plays the short fade between them. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
