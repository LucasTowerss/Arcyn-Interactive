import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: { absolute: "Page not found | LuTore Corp." }, robots: { index: false } };

/** Every address LuTore's site doesn't have. */
export default function Missing(): never {
  notFound();
}
