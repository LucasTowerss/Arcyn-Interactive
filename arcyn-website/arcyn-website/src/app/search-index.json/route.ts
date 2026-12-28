import { NextResponse } from "next/server";
import { STATUS } from "@/content/types";
import { support } from "@/content/support";
import { getProducts } from "@/lib/catalog";
import { getArticles } from "@/lib/news";
import type { SearchEntry } from "@/lib/search";
import { site } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const [products, articles] = await Promise.all([getProducts(), getArticles()]);
  const entries: SearchEntry[] = [
    ...products.map((p): SearchEntry => ({ title: p.name, text: p.description, href: `/products/${p.slug}`, group: "Products", words: [p.category, STATUS[p.status].label, p.question, ...p.features.map((f) => f.title)].join(" ") })),
    ...articles.map((a): SearchEntry => ({ title: a.title, text: a.summary, href: `/news/${a.slug}`, group: "News", words: `${a.category} ${a.body.replace(/[#*_`\[\]()]/g, " ")}` })),
    { title: "Downloads", text: "Installers, versions, sizes and requirements", href: "/downloads", group: "Resources", words: "install exe windows sha-256" },
    { title: "News", text: "Announcements, releases and updates", href: "/news", group: "Resources" },
    { title: "About Us", text: "Who we are and who founded ARCYN", href: "/about", group: "Resources", words: "company story founder lutore values mission meaning" },
    { title: "LuTore Corp.", text: "The parent company of ARCYN Interactive", href: site.parent.href, group: "Resources", words: "corporate company group owner holding" },
    { title: "Our Vision", text: "One ecosystem of independent applications", href: "/vision", group: "Resources", words: "future diagram roadmap" },
    { title: "Contact", text: "General, technical and business inquiries, partnerships and feedback", href: "/contact", group: "Resources", words: "email message help" },
    { title: "Account", text: "Create an ARCYN account, sign in or change your password", href: "/account", group: "Resources", words: "login register sign up email password delete" },
    { title: "Support", text: "Answers about installing and using ARCYN applications", href: "/support", group: "Resources", words: "help faq questions" },
    ...support.flatMap((t) => t.questions.map((q): SearchEntry => ({ title: q.question, text: q.answer, href: `/support#${q.id}`, group: "Resources", words: t.topic }))),
    { title: "Privacy Policy", text: "What this website and ARCYN Launcher do with data", href: "/privacy", group: "Resources", words: "cookies tracking" },
    { title: "Terms of Service", text: "The rules for using this website and our software", href: "/terms", group: "Resources", words: "license legal" },
  ];
  return NextResponse.json(entries);
}
