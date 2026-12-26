import type { ReactNode } from "react";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";
import { PageHead } from "./PageHead";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHead title={title}>
        <p>Last updated <time dateTime={site.legalUpdated}>{formatDate(site.legalUpdated)}</time></p>
      </PageHead>
      <div className="shell py-16 md:py-24">
        <div className="prose">{children}</div>
      </div>
    </>
  );
}
