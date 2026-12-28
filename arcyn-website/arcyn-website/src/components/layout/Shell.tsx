import type { ReactNode } from "react";
import { MarkDefs } from "@/components/brand/Mark";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** The account service leads to the front page when it doesn't accept the address an app asked for.
 * What the link in the email brought along is then taken to the page that knows what to do with it,
 * before anything is drawn. */
const LINK = `(function(){var h=location.hash,p=location.pathname;if(/[#&](access_token|error_code)=/.test(h)&&!/^\\/account\\/(signed|password)/.test(p))location.replace(/[#&]type=recovery(&|$)/.test(h)?"/account/password"+h:"/account/signed"+h)})()`;

/** What surrounds every page of ARCYN Interactive. LuTore Corp. has a shell of its own. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <script dangerouslySetInnerHTML={{ __html: LINK }} />
      <MarkDefs />
      <Header />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
