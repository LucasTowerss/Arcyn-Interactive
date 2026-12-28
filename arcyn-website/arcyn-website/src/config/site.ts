/** Facts about the company and the site, in one place. */
export const site = {
  name: "ARCYN Interactive",
  shortName: "ARCYN",
  slogan: "Everything Gaming. Better.",
  description: "ARCYN Interactive develops applications for PC gamers. A company of LuTore Corp.",
  /** Where this site is. The site of LuTore Corp. links here with the complete address. */
  address: "https://arcyn-interactive.vercel.app",
  founder: {
    name: "LuTore Corp.",
    position: "Founder and parent company of ARCYN Interactive",
    description: "LuTore Corp. founded ARCYN Interactive with the vision of building an ecosystem of innovative software products designed to improve the gaming experience.",
    /** A picture in /public. Without one, the page shows the emblem of LuTore Corp. */
    photo: null as string | null,
  },
  /** The company ARCYN Interactive belongs to. Its site is part of this project, in `src/app/lutore`,
   * and `next.config.ts` serves it under its own address. */
  parent: { name: "LuTore Corp.", href: "https://lutore.vercel.app" },
  /** BlackStone Mechanics, the other company of the group. Its site is in `src/app/blackstone`. */
  blackstone: { name: "BlackStone Mechanics", href: "https://blackstone-mechanics.vercel.app" },
  /** Only real profiles belong here. While the list is empty, the footer leaves the section out. */
  social: [] as { name: string; url: string }[],
  /** Set to false once confirmation emails reach everyone (ARCYN's service at Cloudflare with EMAIL and MAIL_FROM). */
  accountsOpening: true,
  /** When the privacy policy and the terms last changed. */
  legalUpdated: "2026-12-28",
} as const;

export const meaning = [
  { letter: "A", word: "Advancement" },
  { letter: "R", word: "Research" },
  { letter: "C", word: "Computing" },
  { letter: "Y", word: "Your" },
  { letter: "N", word: "Next Level" },
] as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Downloads", href: "/downloads" },
  { label: "About Us", href: "/about" },
  { label: "Our Vision", href: "/vision" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
] as const;

/** The public address, for links that must be complete (sitemap, link previews). */
export function siteUrl(): string {
  const own = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (own) return own;
  // Not VERCEL_PROJECT_PRODUCTION_URL: with several sites in one project, that is the shortest address, not ours.
  return process.env.VERCEL ? site.address : "http://localhost:3000";
}
