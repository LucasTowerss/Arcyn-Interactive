import { NewsList } from "@/components/NewsList";
import { PageHead } from "@/components/ui/PageHead";
import { NEWS_CATEGORIES } from "@/content/types";
import { getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "News", description: "Releases, development updates and announcements from ARCYN Interactive.", path: "/news" });

export default async function News() {
  const articles = (await getArticles()).map(({ body: _, ...rest }) => rest);
  return (
    <>
      <PageHead title="NEWS">
        <p>Releases, development updates and announcements from ARCYN Interactive.</p>
      </PageHead>
      <div className="shell py-16 md:py-20">
        <NewsList articles={articles} categories={NEWS_CATEGORIES} />
      </div>
    </>
  );
}
