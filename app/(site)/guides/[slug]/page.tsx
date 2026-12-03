import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "@/components/icons";
import { Markdown, headingsOf } from "@/components/mdx/markdown";
import { Byline } from "@/components/review/byline";
import { FaqList } from "@/components/review/faq";
import { ProductRow } from "@/components/review/product-row";
import { TableOfContents } from "@/components/review/toc";
import { PageBar } from "@/components/site/page-bar";
import { GUIDE_TOPICS, getCategory, getGuide, getGuides, getRelatedGuides, requireProducts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { MarketFlags } from "@/components/brand/country-flag";

export function generateStaticParams() {
  return getGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({
    title: g.metaTitle ?? g.title,
    description: g.metaDescription ?? g.dek,
    path: `/guides/${g.slug}`,
    type: "article",
    publishedTime: g.published,
    modifiedTime: g.updated,
    keywords: g.keywords,
    image: { url: g.image.src, alt: g.image.alt },
    section: g.topic ? GUIDE_TOPICS[g.topic].label : undefined,
  });
}

function wordCount(md: string) {
  return md.split(/\s+/).filter(Boolean).length;
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const category = getCategory(g.category);
  const related = requireProducts(g.related);
  const moreGuides = getRelatedGuides(g, 3);
  const topic = g.topic ? GUIDE_TOPICS[g.topic] : null;
  const toc = [
    ...(g.keyTakeaways?.length ? [{ id: "key-takeaways", label: "Key takeaways" }] : []),
    ...headingsOf(g.body),
    { id: "products-mentioned", label: "Products mentioned" },
    { id: "faq", label: "FAQs" },
    ...(g.sources?.length ? [{ id: "sources", label: "Sources" }] : []),
  ];
  const url = `${site.url}/guides/${g.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription ?? g.dek,
    image: [g.image.src],
    datePublished: g.published,
    dateModified: g.updated,
    inLanguage: "en-US",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: topic?.label,
    keywords: g.keywords?.join(", "),
    wordCount: wordCount(g.body),
    author: { "@type": "Organization", name: site.editorialTeam, url: `${site.url}/about` },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
    about: related.slice(0, 5).map((p) => ({ "@type": "SoftwareApplication", name: p.name, applicationCategory: "BusinessApplication" })),
  };

  return (
    <>
      <PageBar crumbs={[{ label: "Guides", href: "/guides" }, ...(category ? [{ label: category.name, href: `/${category.slug}` }] : []), { label: g.title.split(":")[0] }]} />
      <article>
        <header className="border-b border-border bg-white">
          <div className="container-site max-w-[1100px] py-10">
            <p className="flex flex-wrap items-center gap-2 eyebrow text-blue-500">
              {g.trending ? <span className="rounded-xs bg-green-500 px-1.5 py-0.5 text-[11px] text-ink-900">Trending</span> : null}
              <MarketFlags markets={g.market === "ALL" ? ["US", "CA"] : [g.market]} height={11} />
              <span>
                {topic ? topic.label : g.market === "CA" ? "Canada guide" : "Buying guide"} · {g.market === "CA" ? "Canada" : g.market === "US" ? "United States" : "US & Canada"} · {g.readMinutes} min read
              </span>
            </p>
            <h1 className="mt-3 font-display text-[32px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">{g.title}</h1>
            <p className="mt-4 max-w-[64ch] font-body text-[19px] leading-[31px] text-ink-700">{g.dek}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Byline updated={g.updated} />
              {g.published !== g.updated ? <span className="font-ui text-[13px] text-ink-500">First published {formatDate(g.published)}</span> : null}
            </div>
            <figure className="relative mt-8 aspect-[16/7] overflow-hidden rounded-xl border border-border">
              <Image src={g.image.src} alt={g.image.alt} fill priority sizes="(min-width: 1100px) 1100px, 100vw" className="object-cover" />
            </figure>
          </div>
        </header>
        <div className="container-site grid max-w-[1100px] gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <aside>
            <TableOfContents items={toc} />
          </aside>
          <div className="min-w-0 space-y-12">
            {g.keyTakeaways?.length ? (
              <section id="key-takeaways" className="scroll-mt-28 rounded-lg border border-border bg-surface-subtle p-6">
                <h2 className="font-display text-[20px] font-semibold text-ink-900">Key takeaways</h2>
                <ul className="mt-3 space-y-2.5">
                  {g.keyTakeaways.map((k) => (
                    <li key={k} className="flex gap-2.5 font-body text-[16px] leading-[26px] text-ink-800">
                      <Check size={18} weight="bold" className="mt-1 shrink-0 text-green-700" aria-hidden />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <Markdown source={g.body} />
            <section id="products-mentioned" className="scroll-mt-28">
              <h2 className="font-display text-[26px] font-semibold text-ink-900">Products mentioned in this guide</h2>
              <ul className="mt-4 overflow-hidden rounded-lg border border-border bg-white">
                {related.map((p) => (
                  <ProductRow key={p.slug} product={p} label={p.bestFor.split(" that ")[0].split(" who ")[0]} />
                ))}
              </ul>
            </section>
            <section id="faq" className="scroll-mt-28">
              <h2 className="mb-4 font-display text-[26px] font-semibold text-ink-900">FAQs</h2>
              <FaqList faqs={g.faqs} />
            </section>
            {g.sources?.length ? (
              <section id="sources" className="scroll-mt-28">
                <h2 className="font-display text-[22px] font-semibold text-ink-900">Sources</h2>
                <p className="mt-1 font-ui text-[13px] text-ink-500">Facts, dates and prices in this guide were checked against these sources on {formatDate(g.updated)}.</p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 font-ui text-[14px] leading-[22px] text-ink-700">
                  {g.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="nofollow noopener" className="text-blue-500 underline underline-offset-2 hover:text-blue-600">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {moreGuides.length ? (
              <section aria-labelledby="more-guides" className="border-t border-border pt-10">
                <h2 id="more-guides" className="font-display text-[22px] font-semibold text-ink-900">
                  Keep reading
                </h2>
                <ul className="mt-4 grid gap-4 md:grid-cols-3">
                  {moreGuides.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/guides/${m.slug}`} className="group block h-full rounded-lg border border-border bg-white p-4 transition-shadow hover:shadow-md">
                        <p className="eyebrow text-blue-500">{m.topic ? GUIDE_TOPICS[m.topic].label : "Guide"}</p>
                        <p className="mt-1.5 font-display text-[16px] leading-[22px] font-semibold text-ink-900 group-hover:text-blue-500">{m.title}</p>
                        <p className="mt-1.5 font-ui text-[12px] text-ink-500">{m.readMinutes} min read</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
