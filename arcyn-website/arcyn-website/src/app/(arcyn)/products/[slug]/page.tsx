import { ArrowLeft, Check, CircleDashed } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductIcon } from "@/components/brand/ProductIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Changelog } from "@/components/ui/Changelog";
import { AndroidFacts } from "@/components/ui/AndroidFacts";
import { AndroidButton, DownloadButton } from "@/components/ui/DownloadButton";
import { Facts } from "@/components/ui/Facts";
import { Gallery } from "@/components/ui/Gallery";
import { ProductPicture } from "@/components/ui/ProductPicture";
import { StatusLabel } from "@/components/ui/Status";
import { STATUS } from "@/content/types";
import { downloadable, downloadableAndroid, getProduct, getProducts } from "@/lib/catalog";
import { formatDate, formatSize } from "@/lib/format";
import { installerFacts } from "@/lib/installers";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/products/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const product = await getProduct((await params).slug);
  return product ? pageMetadata({ title: product.name, description: product.description, path: `/products/${product.slug}`, image: `/og/${product.slug}.png` }) : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const release = downloadable(product);
  const facts = release && (await installerFacts(release));
  const phone = downloadableAndroid(product);
  const ready = product.features.filter((f) => f.state === "available");
  const planned = product.features.filter((f) => f.state === "planned");
  // The first picture already stands at the top of the page.
  const rest = product.screenshots.slice(1);

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-line pt-28 md:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: `radial-gradient(70% 60% at 50% 88%, color-mix(in srgb, ${product.color} 30%, transparent), transparent)` }} />
        <div className="shell">
          <Link href="/products" className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-mute hover:text-white">
            <ArrowLeft aria-hidden="true" className="size-4" /> All products
          </Link>
          <div className="mt-6 flex flex-col items-center text-center">
            <ProductIcon product={product} className="size-24 md:size-28" />
            <h1 className="display mt-8 text-[clamp(2.6rem,7vw,6.5rem)]">{product.name}</h1>
            <p className="mt-3 text-mute">{product.category}</p>
            <p className="mt-6 max-w-[56ch] text-lg text-[#c4cada] md:text-xl md:leading-relaxed">{product.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <DownloadButton product={product} size="lg" />
              <AndroidButton product={product} size="lg" />
              {release && <StatusLabel status={product.status} className="min-h-11 text-base" />}
            </div>
            {release && facts && (
              <p className="mt-4 text-sm text-mute">
                Version {release.version}, {facts.size ? `${formatSize(facts.size)}, ` : ""}Windows 10 and 11{phone && `. For Android ${phone.version}, Android 8 or newer`}
              </p>
            )}
          </div>
          <div className="mx-auto mt-14 -mb-[3%] max-w-6xl md:mt-20">
            <ProductPicture product={product} sizes="(min-width: 80rem) 72rem, 92vw" eager />
          </div>
        </div>
      </header>

      <section className="shell grid gap-x-16 gap-y-6 pt-24 md:pt-32 lg:grid-cols-[1fr_1.1fr]">
        <h2 className="display text-[clamp(2rem,4vw,3.75rem)]">{product.question}</h2>
        <div className="max-w-[56ch] text-lg text-mute md:text-xl md:leading-relaxed">
          <p>{product.details}</p>
          {!product.screenshots.length && <p className="mt-5 text-base md:text-lg">The picture above is a concept with made-up content. {product.name} isn’t released, and the finished application may look different.</p>}
        </div>
      </section>

      {rest.length > 0 ? (
        <section className="section shell">
          <h2 className="heading text-[clamp(1.75rem,3vw,2.75rem)]">See it</h2>
          <p className="mt-2 mb-9 max-w-[62ch] text-mute">Pictures of the current version, shown with example content.</p>
          <Gallery shots={rest} />
        </section>
      ) : (
        <div className="pb-24 md:pb-32" />
      )}

      <section className="section border-y border-line bg-ground-2">
        <div className="shell space-y-20">
          {ready.length > 0 && (
            <div>
              <h2 className="heading text-[clamp(1.75rem,3vw,2.75rem)]">What works today</h2>
              <ul className="mt-9 grid gap-x-12 sm:grid-cols-2 xl:grid-cols-3">
                {ready.map((f) => (
                  <li key={f.title} className="border-t border-line py-6">
                    <h3 className="flex items-start gap-3 text-lg font-semibold">
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0" style={{ color: product.color }} strokeWidth={2.5} /> {f.title}
                    </h3>
                    <p className="mt-1.5 max-w-[48ch] pl-8 text-mute">{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {planned.length > 0 && (
            <div>
              <h2 className="heading text-[clamp(1.75rem,3vw,2.75rem)]">Planned</h2>
              <p className="mt-2 max-w-[62ch] text-mute">{ready.length ? "Not in the current version. Plans can change." : "What we want it to do. Nothing here can be used yet, and plans can change."}</p>
              <ul className="mt-9 grid gap-x-12 sm:grid-cols-2 xl:grid-cols-3">
                {planned.map((f) => (
                  <li key={f.title} className="border-t border-dashed border-line-strong py-6">
                    <h3 className="flex items-start gap-3 text-lg font-semibold">
                      <CircleDashed aria-hidden="true" className="mt-1 size-5 shrink-0 text-mute" /> {f.title}
                    </h3>
                    <p className="mt-1.5 max-w-[48ch] pl-8 text-mute">{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section shell grid gap-x-16 gap-y-16 lg:grid-cols-2">
        <div>
          <h2 className="heading mb-7 text-[clamp(1.6rem,2.4vw,2.25rem)]">Technical information</h2>
          <Facts rows={product.technical} />
        </div>
        <div>
          <h2 className="heading mb-7 text-[clamp(1.6rem,2.4vw,2.25rem)]">System requirements</h2>
          <Facts rows={product.requirements} />
        </div>
        <div className="lg:col-span-2">
          <h2 className="heading mb-7 text-[clamp(1.6rem,2.4vw,2.25rem)]">Development status</h2>
          <Facts rows={[["Status", <StatusLabel key="s" status={product.status} className="text-base" />], ["What it means", STATUS[product.status].note], ["Latest version", release ? <>{release.version}{release.date && <>, released <time dateTime={release.date}>{formatDate(release.date)}</time></>}</> : "None yet"]]} />
        </div>
      </section>

      <section id="changelog" className="shell pb-[clamp(5rem,10vw,10rem)]">
        <h2 className="heading mb-7 text-[clamp(1.6rem,2.4vw,2.25rem)]">Changelog</h2>
        {product.releases.length ? <Changelog releases={product.releases} /> : <p className="max-w-[60ch] border-y border-line py-8 text-mute">No versions yet. The first one will be listed here with everything it includes.</p>}
      </section>

      {phone && product.android && (
        <section id="android" className="shell pb-[clamp(5rem,10vw,10rem)]">
          <AndroidFacts product={product} />
          <h3 className="heading mt-14 mb-7 text-xl">Changelog for Android</h3>
          <Changelog releases={product.android.releases} prefix="android-" />
        </section>
      )}

      <section id="download" className="section border-t border-line bg-ground-2">
        <div className="shell grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="display text-[clamp(2.1rem,4.4vw,4rem)]">{release ? `Get ${product.name}` : `${product.name} isn’t out yet`}</h2>
            {release ? (
              <>
                <div className="mt-8 flex flex-wrap gap-3"><DownloadButton product={product} size="lg" /><AndroidButton product={product} size="lg" /></div>
                <p className="mt-5"><Link href="/downloads" className="text-frost underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white">All downloads</Link></p>
              </>
            ) : (
              <>
                <p className="mt-5 max-w-[52ch] text-lg text-mute">There is nothing to download today, and no release date. When that changes, it will be on the news page first.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/news" tone="secondary" size="lg">Read the news</ButtonLink>
                  <ButtonLink href="/products" tone="quiet" className="px-3">See other products</ButtonLink>
                </div>
              </>
            )}
          </div>
          {release && facts && (
            <div>
              <Facts rows={[["File", <span key="f" className="break-all">{facts.fileName}</span>], ["Size", facts.size ? formatSize(facts.size) : "Unknown"], ["SHA-256", facts.sha256 ? <code key="h" className="text-sm break-all">{facts.sha256}</code> : "Not provided"]]} />
              {product.notes.map((n) => (
                <p key={n} className="mt-4 max-w-[62ch] text-[0.9375rem] text-mute">{n}</p>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
