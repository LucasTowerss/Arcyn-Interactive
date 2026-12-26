"use client";

import { useEffect, useState } from "react";

/** Pages are made ahead of time, so the visitor's own clock has the last word. */
export function Year() {
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
