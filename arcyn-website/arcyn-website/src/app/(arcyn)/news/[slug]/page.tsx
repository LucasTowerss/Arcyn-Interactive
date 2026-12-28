import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { ButtonLink } from "@/components/ui/Button";
import { AndroidButton, DownloadButton } from "@/components/ui/DownloadButton";
import { downloadable, downloadableAndroid, getProduct } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { getArticle, getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/news/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = async () => (await getArticles()).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props) {
  const a = await getArticle((await params).slug);
  return a ? pageMetadata({ title: a.title, description: a.summary, path: `/news/${a.slug}`, image: a.product ? `/og/${a.product}.png` : undefined, type: "article", date: a.date }) : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const product = article.product ? await getProduct(article.product) : null;
  const newest = product && (article.android ? downloadableAndroid(product) : downloadable(product))?.version;
  return (
    <article className="shell pt-28 pb-24 md:pt-36">
      <Link href="/news" className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-mute hover:text-white">
        <ArrowLeft aria-hidden="true" className="size-4" /> All news
      </Link>
      <header className="mt-6 max-w-5xl">
        <h1 className="display text-[clamp(2.2rem,5vw,4.5rem)]">{article.title}</h1>
        <p className="mt-6 text-mute">
          {article.category}, <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
      </header>
      <Image src={article.image} alt={article.imageAlt} width={2000} height={1250} sizes="(min-width: 94rem) 86rem, 94vw" preload className="mt-10 aspect-[16/8] w-full rounded-panel border border-line object-cover object-top" />
      <div className="mt-14 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose">
          {/* The text of an automatic article already begins with it. */}
          {!article.body.includes(article.summary) && <p className="text-[1.3rem] leading-relaxed text-white">{article.summary}</p>}
          <Markdown>{article.body}</Markdown>
          {newest && article.version && newest !== article.version && (
            <p>
              This article is about version {article.version}. The newest one is {newest}, and <Link href={`/products/${product?.slug}#${article.android ? "android" : "changelog"}`}>its changes are listed here</Link>.
            </p>
          )}
        </div>
        {product && (
          <aside aria-label="About this product" className="h-fit rounded-panel border border-line bg-card p-6 lg:sticky lg:top-28">
            <ProductIcon product={product} className="size-14" />
            <p className="heading mt-4 text-xl">{product.name}</p>
            <p className="mt-2 text-[0.9375rem] text-mute">{product.description}</p>
            <div className="mt-5 flex flex-col gap-2.5">
              {downloadable(product) && <DownloadButton product={product} />}
              <AndroidButton product={product} />
              <ButtonLink href={`/products/${product.slug}`} tone="secondary">About {product.name}</ButtonLink>
            </div>
          </aside>
        )}
      </div>
    </article>
  );
}
