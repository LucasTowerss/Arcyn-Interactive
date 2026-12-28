import type { ReactNode } from "react";
import { MarkDefs } from "@/components/brand/Mark";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** What surrounds every page of ARCYN Interactive. LuTore Corp. has a shell of its own. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <MarkDefs />
      <Header />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
