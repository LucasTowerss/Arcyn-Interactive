import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Release } from "@/content/types";

export interface InstallerFacts {
  fileName: string;
  size: number | null;
  sha256: string | null;
}

/**
 * Size and fingerprint of an installer, taken from the file itself when it is part of the site.
 * Runs while the site is built, so a wrong path stops the build instead of reaching a visitor.
 */
export async function installerFacts(release: Release): Promise<InstallerFacts | null> {
  const installer = release.installer;
  if (!installer) return null;
  const fileName = installer.url.split("/").pop() ?? installer.url;
  if (!installer.url.startsWith("/")) return { fileName, size: installer.size ?? null, sha256: installer.sha256 ?? null };
  const root = path.join(process.cwd(), "public", "files");
  const file = path.join(root, path.basename(installer.url));
  if (installer.url !== `/files/${path.basename(installer.url)}`) throw new Error(`Installers belong in public/files. Check "${installer.url}" in src/content/products.ts.`);
  const bytes = await readFile(file).catch(() => {
    throw new Error(`The installer ${installer.url} is listed in src/content/products.ts, but the file isn't in public/files.`);
  });
  return { fileName, size: bytes.byteLength, sha256: createHash("sha256").update(bytes).digest("hex") };
}
