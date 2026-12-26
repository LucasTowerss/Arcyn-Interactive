export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** "2026-12-26" → "December 26, 2026", the same everywhere. */
export const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export const formatSize = (bytes: number) => (bytes >= 1024 ** 3 ? `${(bytes / 1024 ** 3).toFixed(1)} GB` : `${(bytes / 1024 ** 2).toFixed(1)} MB`);
