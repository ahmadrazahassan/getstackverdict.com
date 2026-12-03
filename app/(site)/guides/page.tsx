import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBar } from "@/components/site/page-bar";
import { GUIDE_TOPICS, getGuides, getGuidesByTopic, getTrendingGuides } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Guide, GuideTopic } from "@/lib/types";
import { MarketFlags } from "@/components/brand/country-flag";

export const metadata: Metadata = pageMetadata({
  title: `Business Software Guides ${site.editorialYear}: Accounting, ERP & Payroll`,
  description:
    "Sourced guides for US and Canadian finance teams: Sage Intacct and Sage 50 pricing, QuickBooks migrations, 1099 rules, AI in accounting, payroll and sales tax.",
  path: "/guides",
});

const TOPIC_ORDER: GuideTopic[] = ["sage", "erp", "accounting", "payroll", "tax", "industry"];

function marketLabel(g: Guide) {
  return g.market === "CA" ? "Canada" : g.market === "US" ? "United States" : "US & Canada";
}

function GuideCard({ g, priority = false }: { g: Guide; priority?: boolean }) {
  return (
    <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/9]">
        <Image src={g.image.src} alt={g.image.alt} fill priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
        {g.trending ? <span className="absolute top-3 left-3 rounded-xs bg-green-500 px-1.5 py-0.5 font-ui text-[11px] font-semibold text-ink-900">Trending</span> : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 eyebrow text-blue-500">
          <MarketFlags markets={g.market === "ALL" ? ["US", "CA"] : [g.market]} height={10} />
          {marketLabel(g)} · {g.readMinutes} min read
        </p>
        <p className="mt-2 font-display text-[19px] leading-6 font-semibold text-ink-900 group-hover:text-blue-500">{g.title}</p>
        <p className="mt-2 line-clamp-3 font-ui text-[14px] leading-5 text-ink-600">{g.dek}</p>
        <p className="mt-auto pt-3 font-ui text-[12px] text-ink-500">Updated {formatDate(g.updated)}</p>
      </div>
    </Link>
  );
}

export default function GuidesPage() {
  const all = getGuides();
  const trending = getTrendingGuides().slice(0, 6);
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${site.name} guides`,
    url: `${site.url}/guides`,
    hasPart: all.map((g) => ({ "@type": "Article", headline: g.title, url: `${site.url}/guides/${g.slug}`, dateModified: g.updated })),
  };

  return (
    <>
      <PageBar crumbs={[{ label: "Guides" }]} showDisclosure={false} />
      <section className="border-b border-border bg-[linear-gradient(180deg,#F3F7FF_0%,#FFFFFF_100%)]">
        <div className="container-site py-12">
          <p className="eyebrow text-blue-500">{all.length} in-depth guides · US &amp; Canada</p>
          <h1 className="mt-3 font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">Business software guides</h1>
          <p className="mt-3 max-w-[66ch] font-body text-[18px] leading-[30px] text-ink-700">
            Plain-English, sourced guides to pricing, migrating and running finance, payroll and tax software in the US and Canada. Every date, rate and price is checked against primary sources.
          </p>
          <nav aria-label="Guide topics" className="mt-6 flex flex-wrap gap-2">
            {TOPIC_ORDER.map((t) => (
              <a key={t} href={`#${t}`} className="rounded-sm border border-border bg-white px-3 py-1.5 font-ui text-[13px] font-medium text-ink-700 hover:border-blue-500 hover:text-blue-500">
                {GUIDE_TOPICS[t].label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container-site space-y-16 py-12">
        <Link href="/sage" className="group flex flex-col gap-4 rounded-xl border border-border bg-surface-subtle p-6 transition-shadow hover:shadow-md md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-blue-500">Vendor guide · US &amp; Canada</p>
            <p className="mt-2 font-display text-[22px] font-semibold text-ink-900 group-hover:text-blue-500">Which Sage product is right for you? Every Sage product compared</p>
            <p className="mt-1 font-ui text-[14px] text-ink-600">Sage Intacct, Sage 50, Sage Accounting, Payroll, HR, Sage 100, 300, X3 and construction, with USD and CAD pricing.</p>
          </div>
          <span className="btn btn-blue btn-md shrink-0">
            <span>Read the guide</span>
          </span>
        </Link>

        {trending.length ? (
          <section aria-labelledby="trending">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="trending" className="font-display text-[28px] font-semibold text-ink-900">
                  Trending now
                </h2>
                <p className="mt-1 font-ui text-[15px] text-ink-600">The changes and decisions North American finance teams are searching for this season.</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trending.map((g, i) => (
                <li key={g.slug}>
                  <GuideCard g={g} priority={i < 3} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {TOPIC_ORDER.map((t) => {
          const list = getGuidesByTopic(t);
          if (!list.length) return null;
          return (
            <section key={t} id={t} aria-labelledby={`h-${t}`} className="scroll-mt-28">
              <h2 id={`h-${t}`} className="font-display text-[28px] font-semibold text-ink-900">
                {GUIDE_TOPICS[t].label}
              </h2>
              <p className="mt-1 max-w-[70ch] font-ui text-[15px] text-ink-600">{GUIDE_TOPICS[t].description}</p>
              <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {list.map((g) => (
                  <li key={g.slug}>
                    <GuideCard g={g} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
