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
  // The address keeps its old spelling, and what is saved gets the name as it is written now.
  const fileName = (installer.url.split("/").pop() ?? installer.url).replace(/^Arcyn-/, "ARCYN-").replace(/^ARCYN-Max-/, "ARCYN-MAX-");
  if (!installer.url.startsWith("/")) return { fileName, size: installer.size ?? null, sha256: installer.sha256 ?? null };
  const root = path.join(process.cwd(), "public", "files");
  const file = path.join(root, path.basename(installer.url));
  if (installer.url !== `/files/${path.basename(installer.url)}`) throw new Error(`Installers belong in public/files. Check "${installer.url}" in src/content/products.ts.`);
  const bytes = await readFile(file).catch(() => {
    throw new Error(`The installer ${installer.url} is listed in src/content/products.ts, but the file isn't in public/files.`);
  });
  return { fileName, size: bytes.byteLength, sha256: createHash("sha256").update(bytes).digest("hex") };
}

/**
 * Installed applications read `public/updates/<product>.json` to find new versions. It is made by
 * `scripts/sign-update.mjs` in the project of the application. If it doesn't describe the newest
 * release, the build stops, because every installed copy would refuse the download.
 */
export async function checkUpdateFile(product: string, release: Release, facts: InstallerFacts): Promise<void> {
  const text = await readFile(path.join(process.cwd(), "public", "updates", `${product}.json`), "utf8").catch(() => {
    throw new Error(`public/updates/${product}.json is missing. Create it with scripts/sign-update.mjs in the project of the application.`);
  });
  const { version, size, sha256 } = JSON.parse(JSON.parse(text).payload) as { version: string; size: number; sha256: string };
  if (version !== release.version || size !== facts.size || sha256 !== facts.sha256) {
    throw new Error(`public/updates/${product}.json is for ${version}, but it doesn't match the installer of ${release.version}. Sign the new installer with scripts/sign-update.mjs.`);
  }
}
