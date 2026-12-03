import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IllFactCheck, IllNewsletter, IllPricing, IllTesting } from "@/components/brand/illustrations";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight, Check } from "@/components/icons";
import { CategoryDirectory } from "@/components/home/category-directory";
import { Hero } from "@/components/home/hero";
import { MobileCollapse } from "@/components/home/mobile-collapse";
import { TopPicksBoard } from "@/components/home/top-picks-board";
import { ComparisonsGrid } from "@/components/review/comparisons-grid";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { getCategories, getComparisons, getProduct, getTrendingGuides, pricesCheckedCount, productCount } from "@/lib/data";
import { images } from "@/lib/data/images";
import { formatMonth } from "@/lib/format";
import { overallScore } from "@/lib/scoring";
import { pageMetadata } from "@/lib/seo";
import { pricingHref } from "@/lib/pricing-href";
import { site } from "@/lib/site";
import { CountryFlag } from "@/components/brand/country-flag";

export const metadata: Metadata = pageMetadata({
  title: `${site.name}: Business Software Reviews for the US & Canada`,
  description: "Independent reviews of accounting, ERP, payroll and HR software for US and Canadian businesses, with real USD and CAD pricing and no paid rankings.",
  path: "/",
});

export default function HomePage() {
  const categories = getCategories();
  const comparisons = getComparisons();
  const guides = getTrendingGuides().slice(0, 6);
  const intacct = getProduct("sage-intacct");

  const stats = [
    {
      value: productCount(),
      label: "Products reviewed",
      note: "Across accounting, ERP, payroll, HR, construction and nonprofit",
    },
    {
      value: categories.length,
      label: "Software categories",
      note: "Each with its own buyer's guide",
    },
    {
      value: pricesCheckedCount(),
      label: "Published prices checked",
      note: `Last checked ${formatMonth("2026-11-28")}`,
    },
    {
      value: 0,
      label: "Paid rankings",
      note: "Vendors can't buy a better score",
    },
  ];

  return (
    <>
      {/* Hero: centered, minimal */}
      <Hero />

      {/* Categories: a directory with quick links into each category */}
      <CategoryDirectory />

      {/* Top picks: every category leaderboard at once */}
      <TopPicksBoard updated="2026-11-28" />

      {/* Featured review: Sage Intacct */}
      {intacct ? (
        <section className="container-site pt-16 md:pt-20">
          <div className="grid gap-8 overflow-hidden rounded-xl border border-border bg-white p-6 shadow-sm md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="eyebrow text-blue-500">Featured review · Mid-market finance</p>
              <div className="mt-4 flex items-center gap-4">
                <ProductLogo name={intacct.name} logo={intacct.logo} size="lg" />
                <h2 className="font-display text-[26px] leading-8 font-semibold tracking-[-0.015em] text-ink-900 md:text-[32px] md:leading-10">
                  Sage Intacct: the finance-first cloud system for multi-entity organizations
                </h2>
              </div>
              <p className="mt-5 max-w-[60ch] font-body text-[17px] leading-7 text-ink-700">{intacct.ourTake}</p>
              <ul className="mt-5 space-y-2">
                {intacct.pros.slice(0, 3).map((x) => (
                  <li key={x} className="flex gap-2 font-ui text-[15px] text-ink-800">
                    <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/reviews/sage-intacct" className="btn btn-blue btn-lg">
                  <span>Read the full review</span>
                </Link>
                <Link href={pricingHref("sage-intacct")} className="btn btn-secondary btn-lg">
                  <span>Sage Intacct pricing</span>
                </Link>
              </div>
              <Link href="/sage" className="mt-4 inline-flex items-center gap-1.5 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
                Compare every Sage product <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            <div className="rounded-lg border border-border bg-surface-subtle p-5">
              <p className="font-ui text-[13px] font-semibold text-ink-900">{site.scoreName}</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="relative h-2.5 flex-1 overflow-hidden rounded-xs bg-border">
                  <span className="score-fill absolute inset-y-0 left-0 rounded-xs bg-gradient-to-r from-blue-200 to-blue-500" style={{ width: `${overallScore(intacct)}%` }} />
                </span>
                <span className="font-display text-[22px] font-semibold tabular">
                  {overallScore(intacct)}
                  <span className="font-ui text-[12px] font-medium text-ink-500">/100</span>
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {(
                  [
                    ["Functionality & depth", intacct.scores.functionality],
                    ["Scalability", intacct.scores.scalability],
                    ["Security & compliance", intacct.scores.security],
                    ["North American fit", intacct.scores.na_fit],
                    ["Integrations", intacct.scores.integrations],
                  ] as const
                ).map(([label, s]) => (
                  <li key={label} className="flex items-center gap-3">
                    <span className="w-40 shrink-0 font-ui text-[13px] text-ink-700">{label}</span>
                    <span className="relative h-1.5 flex-1 overflow-hidden rounded-xs bg-border">
                      <span className="absolute inset-y-0 left-0 rounded-xs bg-blue-500" style={{ width: `${s}%` }} />
                    </span>
                    <span className="w-7 text-right font-ui text-[12px] font-semibold tabular">{s}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border pt-3 font-ui text-[12px] leading-5 text-ink-600">
                Quote-based pricing. Reported entry deployments run about $9,000–$13,200 per year; see our pricing breakdown for sources.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* How we test */}
      <section className="container-site py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-blue-500">How we rate software</p>
          <h2 className="mt-3 font-display text-[30px] leading-9 font-semibold tracking-[-0.015em] text-ink-900 md:text-[36px] md:leading-[44px]">Three checks behind every score</h2>
          <p className="mt-3 font-body text-[17px] leading-7 text-ink-600">The same nine criteria and weights apply to every product, whether or not the vendor works with us.</p>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              Ill: IllTesting,
              n: "01",
              title: "Product research and testing",
              text: "We review documentation, workflows and release notes, and test products hands-on as our lab grows. Every review says which method was used.",
            },
            {
              Ill: IllPricing,
              n: "02",
              title: "Price verification",
              text: "We check published prices on vendor sites, record the date and source, and flag anything older than 90 days for a recheck.",
            },
            {
              Ill: IllFactCheck,
              n: "03",
              title: "Editorial review",
              text: "Scores are reviewed against a written rubric before publishing. Vendors can request corrections but can't change our verdicts.",
            },
          ].map(({ Ill, n, title, text }) => (
            <li key={n} className="rounded-lg border border-border bg-white p-6">
              <Ill className="h-24 w-auto sm:h-32" />
              <p className="mt-4 font-display text-[14px] font-semibold text-blue-500 tabular">{n}</p>
              <p className="mt-1 font-display text-[20px] font-semibold text-ink-900">{title}</p>
              <p className="mt-2 font-body text-[15px] leading-6 text-ink-600">{text}</p>
            </li>
          ))}
        </ol>
        <Link href="/methodology" className="mt-8 inline-flex items-center gap-1.5 font-ui text-[15px] font-semibold text-blue-500 hover:text-blue-600">
          Read the full methodology <ArrowRight size={16} aria-hidden />
        </Link>
      </section>

      {/* Stats */}
      <section className="bg-ink-900 py-14 text-white">
        <ul className="container-site grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="border-l-2 border-green-400 pl-5">
              <p className="font-display text-[48px] leading-[52px] font-bold tracking-[-0.02em] tabular">{s.value}</p>
              <p className="mt-1 font-ui text-[15px] font-semibold">{s.label}</p>
              <p className="mt-1 font-ui text-[13px] text-white/60">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Comparisons + guides */}
      <section className="container-site py-16 md:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-blue-500">Head-to-head</p>
            <h2 className="mt-3 font-display text-[30px] leading-9 font-semibold tracking-[-0.015em] text-ink-900 md:text-[36px] md:leading-[44px]">Popular comparisons</h2>
          </div>
          <Link href="/compare" className="inline-flex items-center gap-1.5 font-ui text-[15px] font-semibold text-blue-500 hover:text-blue-600">
            Build your own comparison <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <MobileCollapse more={`Show all ${comparisons.length} comparisons`} className="mt-8">
          <ComparisonsGrid items={comparisons} mobileLimit={4} />
        </MobileCollapse>

        <div className="mt-16 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h3 className="font-display text-[26px] font-semibold text-ink-900">Trending guides</h3>
          <Link href="/guides" className="inline-flex items-center gap-1.5 font-ui text-[15px] font-semibold text-blue-500 hover:text-blue-600">
            All guides <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {guides.map((g, i) => (
            // Phones show three; "All guides" sits right above
            <li key={g.slug} className={i >= 3 ? "max-sm:hidden" : undefined}>
              <Link href={`/guides/${g.slug}`} className="group block overflow-hidden rounded-lg border border-border bg-white transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/9]">
                  <Image src={g.image.src} alt={g.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="p-5">
                  <p className="eyebrow text-blue-500">
                    {g.market === "CA" ? "Canada guide" : "Guide"} · {g.readMinutes} min read
                  </p>
                  <p className="mt-2 font-display text-[18px] leading-6 font-semibold text-ink-900 group-hover:text-blue-500">{g.title}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Canada */}
      <section className="border-y border-border bg-surface-subtle">
        <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:items-center">
          <figure className="relative aspect-[3/2] overflow-hidden rounded-xl border border-border">
            <Image src={images.ownerDesk.src} alt={images.ownerDesk.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </figure>
          <div>
            <p className="inline-flex items-center gap-1.5 eyebrow text-blue-500">
              <CountryFlag code="CA" height={11} /> For Canadian businesses
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-9 font-semibold tracking-[-0.015em] text-ink-900 md:text-[36px] md:leading-[44px]">Running a business in Canada?</h2>
            <p className="mt-3 font-body text-[17px] leading-7 text-ink-700">
              We rank software on what Canadian businesses need: GST/HST and QST handling, CRA payroll remittances, CAD billing and French-language support.
            </p>
            <ul className="mt-5 space-y-2">
              {["CAD pricing wherever vendors publish it", "Canadian payroll: T4s, ROEs and CRA remittances", "Québec-ready: QST and French interfaces flagged"].map((l) => (
                <li key={l} className="flex gap-2 font-ui text-[15px] text-ink-800">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {l}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/ca/accounting-software" className="btn btn-blue btn-lg">
                <CountryFlag code="CA" height={13} />
                <span>Best accounting software in Canada</span>
              </Link>
              <Link href="/ca/payroll-software" className="btn btn-secondary btn-lg">
                <CountryFlag code="CA" height={13} />
                <span>Canadian payroll picks</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter (footer links here) */}
      <section id="newsletter" className="container-site scroll-mt-24 py-16 md:py-20">
        <div className="grid items-center gap-8 rounded-xl border border-border bg-white p-6 shadow-sm md:grid-cols-[180px_1fr] md:p-10">
          <IllNewsletter className="mx-auto h-36 w-auto" />
          <div>
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900">The monthly software briefing</h2>
            <p className="mt-2 max-w-xl font-body text-[16px] leading-7 text-ink-600">
              Price changes, new reviews and what actually changed in the tools you use. One email a month, written for finance and operations leaders.
            </p>
            <div className="mt-5 max-w-lg">
              <NewsletterForm source="home" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
