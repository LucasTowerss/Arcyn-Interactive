import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "Page not found | LuTore Corp." }, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="shell py-28 md:py-40">
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] font-semibold tracking-[-0.04em]">This page doesn’t exist</h1>
      <p className="mt-6 max-w-[48ch] text-lg text-(--soft)">The address may be wrong, or the page may have moved.</p>
      <Link href="/" className="mt-10 inline-flex h-13 items-center bg-(--deep) px-7 font-semibold text-white hover:bg-(--sign)">Go to the home page</Link>
    </div>
  );
}
