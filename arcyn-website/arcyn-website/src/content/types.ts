/** The shape of everything the site publishes. A database can return the same types later. */

export const STATUS = {
  available: { label: "Available", note: "Released and ready to download." },
  "early-access": { label: "Early Access", note: "You can download and use it today. It is still changing, and some planned features are missing." },
  "in-development": { label: "In Development", note: "Work is under way. There is nothing to download yet." },
  "coming-soon": { label: "Coming Soon", note: "Planned, but not released. There is nothing to download yet." },
} as const;
export type Status = keyof typeof STATUS;

export type ProductSlug = string;

export interface Feature {
  title: string;
  text: string;
  /** `available` means it works in the version people can download today. */
  state: "available" | "planned";
}

export interface Installer {
  /** A file in /public, such as "/files/App-1.0.0-setup.exe", or a complete https address. */
  url: string;
  platform: "Windows" | "Android";
  /** Read from the file by itself when it is in /public. Needed for files hosted elsewhere. */
  size?: number;
  sha256?: string;
}

export interface Release {
  version: string;
  /** Year-month-day. Left out for builds that were never published. */
  date?: string;
  notes: { title: string; text: string }[];
  installer?: Installer;
  /** The screenshot its news article shows, such as "/images/launcher/capture.webp". An older one of the same product is fine. */
  picture?: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  category: string;
  status: Status;
  /** What someone would ask before they need this app. */
  question: string;
  description: string;
  /** A second, longer paragraph for the product's own page. */
  details: string;
  /** The product's own color, for its icon and highlights. */
  color: string;
  icon: "max" | "launcher" | "performance" | "connect" | "hub" | "generic";
  /** Real pictures of the app. Without any, the page shows a preview marked as a concept. */
  screenshots: Screenshot[];
  features: Feature[];
  technical: [label: string, value: string][];
  requirements: [label: string, value: string][];
  /** Things to know before installing. */
  notes: string[];
  /** Newest first. */
  releases: Release[];
  /** The version for phones, with versions of its own. */
  android?: Android;
}

export interface Android {
  requirements: [label: string, value: string][];
  notes: string[];
  /** Newest first. */
  releases: Release[];
}

export const NEWS_CATEGORIES = ["Product announcement", "Release", "Development update", "Changelog", "Company", "Future project"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface Article {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  summary: string;
  image: string;
  imageAlt: string;
  /** Slug of the product it is about, if any. */
  product?: string;
  /** The version it announces, if any. */
  version?: string;
  /** It announces the version for phones. */
  android?: boolean;
  /** Markdown */
  body: string;
}
