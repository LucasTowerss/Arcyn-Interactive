import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Shell } from "@/components/layout/Shell";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Shell><Notice code="404" title="This page doesn’t exist" actions={<><ButtonLink href="/" size="lg">Go to the home page</ButtonLink><ButtonLink href="/products" tone="secondary" size="lg">See our products</ButtonLink></>}>
      The address may be wrong, or the page may have moved.
    </Notice></Shell>
  );
}
