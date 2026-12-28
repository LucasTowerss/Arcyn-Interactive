import type { Metadata } from "next";
import { Cut, Opening } from "@/components/blackstone/Page";

export const metadata: Metadata = { title: { absolute: "Page not found | BlackStone Mechanics" }, robots: { index: false } };
export default function NotFound() {
  return <><Opening title="No stone here"><p>The address may be wrong, or the page may have moved.</p></Opening><div className="shell pb-32"><Cut href="/">Go to the first page</Cut></div></>;
}
