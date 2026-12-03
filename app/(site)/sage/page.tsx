import type { Metadata } from "next";
import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight, Check } from "@/components/icons";
import { AffiliateCTA } from "@/components/review/affiliate-cta";
import { Byline } from "@/components/review/byline";
import { ComparisonsGrid } from "@/components/review/comparisons-grid";
import { FaqList } from "@/components/review/faq";
import { PriceEstimateBox } from "@/components/review/price-estimate";
import { PriceTag } from "@/components/review/price-tag";
import { ScoreBar } from "@/components/review/score";
import { TableOfContents } from "@/components/review/toc";
import { PageBar } from "@/components/site/page-bar";
import { getComparisons, getGuidesByTopic, getProduct, getSageProducts } from "@/lib/data";
import { overallScore } from "@/lib/scoring";
import { pageMetadata } from "@/lib/seo";
import { pricingHref } from "@/lib/pricing-href";
import { site } from "@/lib/site";
import { CountryFlag, MarketFlags } from "@/components/brand/country-flag";

export const metadata: Metadata = pageMetadata({
  title: `Sage Software Guide ${site.editorialYear}: Every Sage Product Compared`,
  description: "Sage Intacct, Sage 50, Sage 100, Sage 300, Sage X3, Sage Payroll and Sage construction products compared, with real USD and CAD pricing and who each fits.",
  path: "/sage",
});

const decisions = [
  { need: "You're a freelancer or small business in Canada that mainly invoices and files GST/HST, PST or QST", pick: "sage-accounting" },
  { need: "You're a small business (US or Canada) that needs real inventory, assemblies or job costing", pick: "sage-50" },
  { need: "You're mid-sized ($4M+ revenue or 20+ employees), multi-entity, or your close takes too long", pick: "sage-intacct" },
  { need: "You run payroll for Canadian employees and want HR features in the same subscription", pick: "sage-payroll" },
  { need: "You want simple, modular HR for a team of up to 250", pick: "sage-hr" },
  { need: "You're a smaller contractor wanting accounting, projects and service in one package", pick: "sage-100-contractor" },
  { need: "You're a mid-sized contractor moving to cloud, multi-entity job cost and WIP", pick: "sage-intacct-construction" },
  { need: "You're an established contractor or property manager that wants construction, service and lease management in one installed system", pick: "sage-300-cre" },
  { need: "You're a single-entity US distributor or manufacturer that prefers on-premises or hosted ERP with built-in payroll", pick: "sage-100" },
  { need: "You run multiple entities in multiple currencies and want a partner-supported ERP", pick: "sage-300" },
  { need: "You're a multi-site or process manufacturer needing batch genealogy and lot traceability", pick: "sage-x3" },
];

const faqs = [
  { q: "Which Sage product is best for a small business?", a: "In Canada, Sage Accounting ($23–$72 CAD/month) suits most small businesses that mainly invoice and file GST/HST. In the US and Canada, Sage 50 suits small businesses that need inventory and job costing. Sage positions Sage Intacct for organizations with about $4M+ in revenue or 20+ employees." },
  { q: "What's the difference between Sage Intacct and Sage 50?", a: "Sage 50 is small-business accounting with published annual plans and strong inventory. Sage Intacct is cloud financial management for mid-sized and multi-entity organizations, sold as a quoted annual subscription with partner implementation." },
  { q: "Is Sage Accounting available in the United States?", a: "No. Sage Accounting is sold in Canada. In the US, Sage's small-business accounting product is Sage 50, and its mid-market product is Sage Intacct." },
  { q: "Which Sage products are cloud-based?", a: "Sage Intacct, Sage Intacct Construction, Sage Accounting, Sage Payroll, Sage HR and Sage X3 are cloud products; Sage 50 is now cloud-first with a desktop option. Sage X3 can also run on-premises. Sage 100, Sage 300, Sage 300 CRE and Sage 100 Contractor are installed on-premises or hosted (Sage 300 through Sage Partner Cloud)." },
  { q: "How much do Sage Payroll and Sage HR cost?", a: "Sage Payroll (Canada) is $20 CAD a month plus $4.50, $12 or $18 per employee depending on the plan. Sage HR's required Core HR + Leave module is $6.50 per employee per month in the US and $8.00 CAD in Canada, with optional add-ons (prices checked November 2026 on sage.com)." },
  { q: "How much does Sage Intacct cost?", a: "Sage doesn't publish prices; it quotes an annual subscription based on the modules you need. Third-party buyer data puts entry deployments around $9,000–$13,200 a year and typical small and mid-sized deployments around $15,000–$60,000 a year, plus implementation." },
];

export default function SageGuidePage() {
  const sage = getSageProducts().sort((a, b) => overallScore(b) - overallScore(a));
  const intacct = getProduct("sage-intacct");
  const comps = getComparisons().filter((c) => c.a.startsWith("sage") || c.b.startsWith("sage"));
  const sageGuides = getGuidesByTopic("sage");
  const toc = [
    { id: "quick-answer", label: "Which Sage product fits you" },
    { id: "lineup", label: "Every Sage product compared" },
    { id: "sage-intacct", label: "Spotlight: Sage Intacct" },
    { id: "us-canada", label: "US vs Canada lineup" },
    { id: "comparisons", label: "Sage comparisons" },
    { id: "sage-guides", label: "Sage guides" },
    { id: "faq", label: "FAQs" },
  ];

  return (
    <>
      <PageBar crumbs={[{ label: "Guides", href: "/guides" }, { label: "Sage software guide" }]} />
      <section className="border-b border-border bg-[linear-gradient(180deg,#F3F7FF_0%,#FFFFFF_100%)]">
        <div className="container-site py-10 md:py-12">
          <div className="flex items-center gap-3">
            <ProductLogo name="Sage" logo="/logos/sage.png" size="md" />
            <p className="eyebrow text-blue-500">Vendor guide · US &amp; Canada</p>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">
            Which Sage product is right for you? Every Sage product compared for {site.editorialYear}
          </h1>
          <p className="mt-4 max-w-[68ch] font-body text-[18px] leading-[30px] text-ink-700">
            Sage sells more than a dozen business products in North America, and the names are easy to mix up. We mapped the lineup by company size, industry and country, with real USD and CAD prices where Sage publishes them and sourced estimates where it doesn&apos;t.
          </p>
          <div className="mt-5">
            <Byline updated="2026-11-28" />
          </div>
        </div>
      </section>

      <div className="container-site grid gap-10 py-10 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-12">
        <aside>
          <TableOfContents items={toc} />
        </aside>
        <div className="min-w-0 space-y-16">
          <section id="quick-answer" className="scroll-mt-28">
            <h2 className="font-display text-[28px] font-semibold text-ink-900">Which Sage product fits you</h2>
            <ul className="mt-5 divide-y divide-border overflow-hidden rounded-lg border border-border bg-white">
              {decisions.map((d) => {
                const p = getProduct(d.pick);
                if (!p) return null;
                return (
                  <li key={d.need} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_280px] md:items-center">
                    <p className="flex gap-2 font-ui text-[15px] text-ink-800">
                      <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {d.need}
                    </p>
                    <Link href={`/reviews/${p.slug}`} className="group flex items-center gap-3 rounded-md border border-border px-3 py-2 hover:border-blue-500">
                      <ProductLogo name={p.name} logo={p.logo} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-ui text-[14px] font-semibold text-ink-900 group-hover:text-blue-500">{p.name}</span>
                        <span className="block font-ui text-[12px] text-ink-500 tabular">Verdict Score {overallScore(p)}/100</span>
                      </span>
                      <ArrowRight size={15} className="text-blue-500" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="lineup" className="scroll-mt-28">
            <h2 className="font-display text-[28px] font-semibold text-ink-900">Every Sage product compared</h2>
            <p className="mt-2 font-body text-[16px] text-ink-600">Prices follow your market (USD or CAD). Quote-only products show &quot;Custom quote&quot;; see each review for sourced cost estimates.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-white">
              <table className="w-full min-w-[1040px] font-ui text-[14px]">
                <thead className="bg-surface-subtle text-left">
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 font-semibold">Product</th>
                    <th className="px-4 py-3 font-semibold">Best for</th>
                    <th className="px-4 py-3 font-semibold">Markets</th>
                    <th className="px-4 py-3 font-semibold">Starting price</th>
                    <th className="px-4 py-3 font-semibold">Verdict Score</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {sage.map((p) => (
                    <tr key={p.slug} className="border-b border-border align-top last:border-b-0">
                      <td className="px-4 py-4">
                        <span className="flex items-center gap-3">
                          <ProductLogo name={p.name} logo={p.logo} size="sm" />
                          <Link href={`/reviews/${p.slug}`} className="font-semibold text-ink-900 hover:text-blue-500">
                            {p.name}
                          </Link>
                        </span>
                      </td>
                      <td className="min-w-[240px] max-w-[300px] px-4 py-4 text-ink-700">{p.lineupNote ?? p.bestFor}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-ink-700">
                        <span className="inline-flex items-center gap-1">
                          <MarketFlags markets={p.markets} height={11} className="mr-0.5" /> {p.markets.length === 2 ? "US & Canada" : p.markets[0] === "CA" ? "Canada" : "US"}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <PriceTag product={p} />
                      </td>
                      <td className="w-[180px] px-4 py-4">
                        <ScoreBar score={overallScore(p)} size="sm" />
                      </td>
                      <td className="px-4 py-4 text-right">
                        <AffiliateCTA product={p} placement="compare_table" size="sm" variant="secondary" showCaption={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {intacct ? (
            <section id="sage-intacct" className="scroll-mt-28 space-y-5">
              <h2 className="font-display text-[28px] font-semibold text-ink-900">Spotlight: Sage Intacct</h2>
              <div className="rounded-xl border border-border bg-surface-subtle p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="font-display text-[21px] leading-8 font-medium text-ink-900">{intacct.verdict}</p>
                    <ul className="mt-4 space-y-2">
                      {intacct.pros.slice(0, 4).map((x) => (
                        <li key={x} className="flex gap-2 font-ui text-[15px] text-ink-800">
                          <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-full max-w-[280px] space-y-3 rounded-lg border border-border bg-white p-5">
                    <ScoreBar score={overallScore(intacct)} />
                    <AffiliateCTA product={intacct} placement="verdict" fullWidth />
                    <Link href="/reviews/sage-intacct" className="btn btn-secondary btn-md w-full">
                      <span>Read the full review</span>
                    </Link>
                    <Link href={pricingHref("sage-intacct")} className="block text-center font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
                      Sage Intacct pricing explained
                    </Link>
                  </div>
                </div>
              </div>
              {intacct.priceEstimate ? <PriceEstimateBox estimate={intacct.priceEstimate} productName="Sage Intacct" /> : null}
            </section>
          ) : null}

          <section id="us-canada" className="scroll-mt-28">
            <h2 className="font-display text-[28px] font-semibold text-ink-900">US vs Canada lineup</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                { title: "United States", code: "US" as const, items: sage.filter((p) => p.markets.includes("US")) },
                { title: "Canada", code: "CA" as const, items: sage.filter((p) => p.markets.includes("CA")) },
              ].map((col) => (
                <div key={col.title} className="rounded-lg border border-border bg-white p-5">
                  <p className="flex items-center gap-2 font-ui text-[16px] font-semibold text-ink-900">
                    <CountryFlag code={col.code} height={14} /> {col.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {col.items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/reviews/${p.slug}`} className="link font-ui text-[14px] font-medium">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-4 font-body text-[15px] leading-6 text-ink-600">
              Key differences: Sage Accounting and Sage Payroll are sold in Canada only, Sage 100 is US-only, and Sage 50 has separate US and Canadian editions with different features and prices.
            </p>
          </section>

          <section id="comparisons" className="scroll-mt-28">
            <h2 className="mb-5 font-display text-[28px] font-semibold text-ink-900">Sage comparisons</h2>
            <ComparisonsGrid items={comps} />
          </section>

          <section id="sage-guides" className="scroll-mt-28">
            <h2 className="mb-5 font-display text-[28px] font-semibold text-ink-900">Sage guides</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {sageGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="group flex h-full items-start justify-between gap-3 rounded-lg border border-border bg-white p-4 transition-colors hover:border-blue-500">
                    <span>
                      <span className="block font-display text-[16px] leading-6 font-semibold text-ink-900 group-hover:text-blue-500">{g.title}</span>
                      <span className="mt-1 block font-ui text-[13px] text-ink-500">{g.readMinutes} min read</span>
                    </span>
                    <ArrowRight size={16} className="mt-1 shrink-0 text-ink-400 group-hover:text-blue-500" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="faq" className="scroll-mt-28">
            <h2 className="mb-4 font-display text-[28px] font-semibold text-ink-900">Sage FAQs</h2>
            <FaqList faqs={faqs} />
          </section>
        </div>
      </div>
    </>
  );
}
