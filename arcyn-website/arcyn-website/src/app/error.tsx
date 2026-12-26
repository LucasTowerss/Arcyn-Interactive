"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Notice title="This page could not load" actions={<><Button size="lg" onClick={reset}>Try again</Button><ButtonLink href="/" tone="secondary" size="lg">Go to the home page</ButtonLink></>}>
      Something went wrong on our side. Trying again often helps.
    </Notice>
  );
}
