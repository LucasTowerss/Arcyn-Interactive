/** Facts about the company and the site, in one place. */
export const site = {
  name: "ARCYN Interactive",
  shortName: "ARCYN",
  slogan: "Everything Gaming. Better.",
  description: "ARCYN Interactive develops applications for PC gamers. Founded by LT Corp., a company of LuTore Corp.",
  founder: {
    name: "LT Corp.",
    /** Shown large on the About page. */
    initials: "LT",
    position: "Founder",
    description: "LT Corp. founded ARCYN Interactive with the vision of building an ecosystem of innovative software products designed to improve the gaming experience.",
    /** A picture in /public. Without one, the page shows the initials. */
    photo: null as string | null,
  },
  /** The company ARCYN Interactive belongs to, with a site of its own under this address. */
  parent: { name: "LuTore Corp.", href: "/lutore" },
  /** Only real profiles belong here. While the list is empty, the footer leaves the section out. */
  social: [] as { name: string; url: string }[],
  /** Set to false once confirmation emails reach everyone (Supabase, Authentication, SMTP Settings). */
  accountsOpening: true,
  /** When the privacy policy and the terms last changed. */
  legalUpdated: "2026-12-27",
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
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}
