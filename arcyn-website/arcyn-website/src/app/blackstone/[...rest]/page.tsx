import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: { absolute: "Page not found | BlackStone Mechanics" }, robots: { index: false } };

/** Every address BlackStone's site doesn't have. */
export default function Missing(): never {
  notFound();
}
