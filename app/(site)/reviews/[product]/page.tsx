import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CostCalculator } from "@/components/charts/cost-calculator";
import { planCostSeries } from "@/lib/cost";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight, Check, ClipboardText, Lifebuoy, LockKey, PlugsConnected, Wrench, X } from "@/components/icons";
import { Markdown, headingsOf } from "@/components/mdx/markdown";
import { AffiliateCTA } from "@/components/review/affiliate-cta";
import { AlternativesRow } from "@/components/review/alternatives-row";
import { ComparisonsGrid } from "@/components/review/comparisons-grid";
import { CriteriaBars } from "@/components/review/criteria-bars";
import { FaqList } from "@/components/review/faq";
import { PriceEstimateBox, SourceLinks } from "@/components/review/price-estimate";
import { PlanCards } from "@/components/review/pricing";
import { PriceTag } from "@/components/review/price-tag";
import { ProsCons } from "@/components/review/pros-cons";
import { ScoreBar } from "@/components/review/score";
import { UserReviews } from "@/components/review/user-reviews";
import { TableOfContents } from "@/components/review/toc";
import { TopicChips } from "@/components/review/topic-chips";
import { CompareCheckbox } from "@/components/site/compare-controls";
import { ProductHeader } from "@/components/templates/product-header";
import { getComparisonsForProduct, getGuidesForProduct, getProduct, products, requireProducts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { METHODOLOGY_VERSION, overallScore } from "@/lib/scoring";
import { fitTitle, jsonLd, pageMetadata } from "@/lib/seo";
import { pricingHref } from "@/lib/pricing-href";
import { site } from "@/lib/site";
import { CountryFlag } from "@/components/brand/country-flag";

export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[product]">): Promise<Metadata> {
  const { product } = await params;
  const p = getProduct(product);
  if (!p) return {};
  return pageMetadata({
    title: fitTitle(`${p.seoName ?? p.name} Review ${site.editorialYear}: Pricing, Pros & Cons`, `${p.seoName ?? p.name} Review ${site.editorialYear}: Pricing & Verdict`, `${p.seoName ?? p.name} Review (${site.editorialYear})`),
    description: `${p.name} scored ${overallScore(p)}/100 in our ${site.editorialYear} review. ${p.verdict.split(". ")[0]}.`.slice(0, 158),
    path: `/reviews/${p.slug}`,
  });
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px] md:leading-9">
      {children}
    </h2>
  );
}

export default async function ProductReviewPage({ params }: PageProps<"/reviews/[product]">) {
  const { product: slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const score = overallScore(p);
  const alternatives = requireProducts(p.alternatives).slice(0, 4);
  const comps = getComparisonsForProduct(p.slug);
  const productGuides = getGuidesForProduct(p.slug);
  const deepDive = p.reviewBody ? headingsOf(p.reviewBody) : [];
  const planCost = planCostSeries(p);

  const toc = [
    { id: "verdict", label: "Verdict" },
    { id: "scores", label: "Score breakdown" },
    { id: "overview", label: `About ${p.name}` },
    ...(deepDive.length ? [{ id: "deep-dive", label: "In-depth review" }] : []),
    { id: "features", label: "Key features" },
    { id: "pricing", label: "Pricing and plans" },
    { id: "pros-cons", label: "Pros and cons" },
    { id: "implementation", label: "Implementation & support" },
    { id: "us-canada", label: "US and Canada" },
    { id: "integrations", label: "Integrations" },
    { id: "user-reviews", label: "User reviews" },
    { id: "alternatives", label: "Alternatives" },
    ...(comps.length ? [{ id: "comparisons", label: "Comparisons" }] : []),
    { id: "faq", label: "FAQs" },
    { id: "how-we-reviewed", label: "How we reviewed" },
  ];

  const priced = p.plans.filter((pl) => pl.amount !== null && pl.amount > 0 && pl.market === "US");
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: p.website,
    publisher: { "@type": "Organization", name: p.vendor.split(" (")[0] },
    ...(priced.length ? { offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: Math.min(...priced.map((x) => x.amount as number)), highPrice: Math.max(...priced.map((x) => x.amount as number)), offerCount: priced.length } } : {}),
    review: {
      "@type": "Review",
      author: { "@type": "Organization", name: site.name },
      datePublished: p.lastUpdated,
      reviewBody: p.verdict,
      reviewRating: { "@type": "Rating", ratingValue: score, bestRating: 100, worstRating: 0 },
    },
  };

  return (
    <>
      <ProductHeader product={p} active="overview" h1={`${p.name} Review`} />

      <div className="container-site grid gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px] xl:gap-12">
        <aside>
          <TableOfContents items={toc} />
        </aside>

        <article className="min-w-0 space-y-14">
          <section id="verdict" className="scroll-mt-28">
            <div className="rounded-xl border border-border bg-surface-subtle p-6 md:p-7">
              <p className="mb-2 inline-flex items-center gap-2 eyebrow text-blue-500">
                <ClipboardText size={15} aria-hidden /> Our verdict
              </p>
              <p className="font-display text-[21px] leading-8 font-medium text-ink-900">{p.verdict}</p>
              <dl className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
                <div>
                  <dt className="font-ui text-[12px] font-semibold tracking-wide text-ink-500 uppercase">Best for</dt>
                  <dd className="mt-1 font-ui text-[14px] leading-5 text-ink-800">{p.bestFor}</dd>
                </div>
                <div>
                  <dt className="font-ui text-[12px] font-semibold tracking-wide text-ink-500 uppercase">Skip it if</dt>
                  <dd className="mt-1 font-ui text-[14px] leading-5 text-ink-800">{p.whoSkip[0]}</dd>
                </div>
                <div>
                  <dt className="font-ui text-[12px] font-semibold tracking-wide text-ink-500 uppercase">Company size</dt>
                  <dd className="mt-1 font-ui text-[14px] leading-5 text-ink-800">{p.companySize}</dd>
                </div>
              </dl>
              <div className="mt-6">
                <AffiliateCTA product={p} placement="verdict" />
              </div>
            </div>
          </section>

          <section id="scores" className="scroll-mt-28 space-y-4">
            <H2 id="scores-h">How {p.name} scored</H2>
            <p className="font-body text-[16px] leading-7 text-ink-700">
              Our {site.scoreName} weighs nine criteria. {p.name} earned <strong className="text-ink-900">{score}/100</strong>. Here&apos;s the breakdown and the reasoning behind the notable scores.
            </p>
            <CriteriaBars product={p} />
          </section>

          <section id="overview" className="scroll-mt-28 space-y-5">
            <H2 id="overview-h">About {p.name}</H2>
            <p className="max-w-[72ch] font-body text-[17px] leading-7 text-ink-800">{p.about}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-border bg-white p-5">
                <p className="mb-3 font-ui text-[16px] font-semibold text-ink-900">Who it&apos;s for</p>
                <ul className="space-y-2">
                  {p.whoFor.map((w) => (
                    <li key={w} className="flex gap-2 font-ui text-[14px] text-ink-700">
                      <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-white p-5">
                <p className="mb-3 font-ui text-[16px] font-semibold text-ink-900">Who should look elsewhere</p>
                <ul className="space-y-2">
                  {p.whoSkip.map((w) => (
                    <li key={w} className="flex gap-2 font-ui text-[14px] text-ink-700">
                      <X size={16} weight="bold" className="mt-0.5 shrink-0 text-danger" aria-hidden /> {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {p.reviewBody ? (
            <section id="deep-dive" className="scroll-mt-28">
              <H2 id="deep-dive-h">In-depth review</H2>
              <Markdown source={p.reviewBody} className="mt-2" />
            </section>
          ) : null}

          <section id="features" className="scroll-mt-28 space-y-5">
            <H2 id="features-h">Key features</H2>
            <div className="grid gap-4 sm:grid-cols-2">
              {p.features.map((f) => (
                <div key={f.name} className="rounded-lg border border-border bg-white p-5">
                  <p className="font-ui text-[16px] font-semibold text-ink-900">{f.name}</p>
                  <p className="mt-1.5 font-body text-[15px] leading-6 text-ink-700">{f.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing" className="scroll-mt-28 space-y-5">
            <H2 id="pricing-h">{p.name} pricing and plans</H2>
            <PlanCards product={p} />
            {p.priceEstimate ? <PriceEstimateBox estimate={p.priceEstimate} productName={p.name} /> : null}
            {planCost ? (
              <CostCalculator
                kind="plans"
                subject={p.name}
                series={planCost.series}
                currency={planCost.currency}
                title={`${p.name} cost calculator`}
                description={`What each ${p.name} plan costs at your team size, from its published list prices.`}
              />
            ) : null}
            <Link href={pricingHref(p.slug)} className="inline-flex items-center gap-1.5 font-ui text-[15px] font-semibold text-blue-500 hover:text-blue-600">
              Full {p.name} pricing breakdown <ArrowRight size={15} aria-hidden />
            </Link>
          </section>

          <section id="pros-cons" className="scroll-mt-28 space-y-6">
            <H2 id="pros-cons-h">{p.name} pros and cons</H2>
            <div className="rounded-lg border border-border bg-white p-5 md:p-6">
              <ProsCons pros={p.pros} cons={p.cons} />
            </div>
            {p.topics.length ? <TopicChips topics={p.topics} /> : null}
          </section>

          <section id="implementation" className="scroll-mt-28 space-y-5">
            <H2 id="implementation-h">Implementation, support and security</H2>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { icon: <Wrench size={22} aria-hidden />, title: "Implementation", text: p.implementation },
                { icon: <Lifebuoy size={22} aria-hidden />, title: "Support", text: p.support },
                { icon: <LockKey size={22} aria-hidden />, title: "Security", text: p.security },
              ]
                .filter((x) => x.text)
                .map((x) => (
                  <div key={x.title} className="rounded-lg border border-border bg-white p-5">
                    <span className="text-blue-500">{x.icon}</span>
                    <p className="mt-2 font-ui text-[16px] font-semibold text-ink-900">{x.title}</p>
                    <p className="mt-1.5 font-body text-[15px] leading-6 text-ink-700">{x.text}</p>
                  </div>
                ))}
            </div>
          </section>

          <section id="us-canada" className="scroll-mt-28 space-y-5">
            <H2 id="us-canada-h">{p.name} in the US and Canada</H2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-border bg-white p-5">
                <p className="flex items-center gap-2 font-ui text-[16px] font-semibold text-ink-900">
                  <CountryFlag code="US" height={14} /> United States
                </p>
                <p className="mt-2 font-body text-[15px] leading-6 text-ink-700">{p.markets.includes("US") ? (p.usNotes ?? `${p.name} is sold to US businesses with USD pricing.`) : `${p.name} isn't currently sold to US businesses.`}</p>
              </div>
              <div className="rounded-lg border border-border bg-white p-5">
                <p className="flex items-center gap-2 font-ui text-[16px] font-semibold text-ink-900">
                  <CountryFlag code="CA" height={14} /> Canada
                </p>
                <p className="mt-2 font-body text-[15px] leading-6 text-ink-700">{p.markets.includes("CA") ? (p.caNotes ?? `${p.name} is available to Canadian businesses.`) : `${p.name} isn't sold in Canada. ${p.caNotes ?? ""}`}</p>
                {p.frenchUi ? <p className="mt-2 font-ui text-[13px] font-medium text-ink-600">French-language interface available.</p> : null}
              </div>
            </div>
          </section>

          <section id="integrations" className="scroll-mt-28 space-y-5">
            <H2 id="integrations-h">Integrations</H2>
            <ul className="flex flex-wrap gap-2">
              {p.integrations.map((i) => (
                <li key={i} className="inline-flex h-9 items-center gap-2 rounded-sm border border-border bg-white px-3 font-ui text-[14px] text-ink-800">
                  <PlugsConnected size={16} className="text-ink-500" aria-hidden /> {i}
                </li>
              ))}
            </ul>
          </section>

          <section id="user-reviews" className="scroll-mt-28 space-y-5">
            <H2 id="user-reviews-h">What users say</H2>
            <UserReviews slug={p.slug} name={p.name} />
          </section>

          <section id="alternatives" className="scroll-mt-28 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <H2 id="alternatives-h">{p.name} alternatives</H2>
              <Link href={`/reviews/${p.slug}/alternatives`} className="hidden shrink-0 items-center gap-1 font-ui text-[14px] font-semibold text-blue-500 sm:inline-flex">
                See all <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            <AlternativesRow main={p} alternatives={alternatives} />
          </section>

          {comps.length ? (
            <section id="comparisons" className="scroll-mt-28 space-y-5">
              <H2 id="comparisons-h">Head-to-head comparisons</H2>
              <ComparisonsGrid items={comps} />
            </section>
          ) : null}

          {productGuides.length ? (
            <section id="guides" className="scroll-mt-28 space-y-5">
              <H2 id="guides-h">Guides about {p.name}</H2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {productGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="group block h-full rounded-lg border border-border bg-white p-4 transition-shadow hover:shadow-md">
                      <p className="eyebrow text-blue-500">{g.readMinutes} min read</p>
                      <p className="mt-1.5 font-display text-[16px] leading-[22px] font-semibold text-ink-900 group-hover:text-blue-500">{g.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section id="faq" className="scroll-mt-28">
            <H2 id="faq-h">{p.name} FAQs</H2>
            <div className="mt-4">
              <FaqList faqs={p.faqs} />
            </div>
          </section>

          <section id="how-we-reviewed" className="scroll-mt-28 rounded-lg border border-border bg-surface-subtle p-6">
            <p className="font-display text-[20px] font-semibold text-ink-900">How we reviewed {p.name}</p>
            <p className="mt-2 font-body text-[15px] leading-6 text-ink-700">
              {p.testingMethod === "research"
                ? `This is a research-based review built from ${p.vendor.split(" (")[0]}'s documentation, public pricing pages and product materials, scored with methodology v${METHODOLOGY_VERSION}. We haven't completed hands-on testing yet; when we do, we'll update this review and note the change below.`
                : `We tested ${p.name} directly and scored it with methodology v${METHODOLOGY_VERSION}.`}{" "}
              <Link href="/methodology" className="link font-medium">
                Read our methodology
              </Link>
              .
            </p>
            {p.sources?.length ? (
              <div className="mt-4">
                <SourceLinks sources={p.sources} label="Sources" />
              </div>
            ) : null}
            <p className="mt-4 font-ui text-[13px] font-semibold text-ink-900">Update history</p>
            <ul className="mt-1 font-ui text-[13px] text-ink-600">
              <li>{formatDate(p.lastUpdated)}: Review published; pricing {p.pricingCheckedAt ? `checked ${formatDate(p.pricingCheckedAt)}` : "confirmed as quote-based"}.</li>
            </ul>
          </section>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-[96px] space-y-4 rounded-lg border border-border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <ProductLogo name={p.name} logo={p.logo} size="sm" />
              <p className="font-display text-[17px] font-semibold text-ink-900">{p.name}</p>
            </div>
            <ScoreBar score={score} />
            <PriceTag product={p} />
            <AffiliateCTA product={p} placement="sticky_rail" fullWidth />
            <Link href={pricingHref(p.slug)} className="btn btn-secondary btn-md w-full">
              <span>View pricing plans</span>
            </Link>
            <div className="border-t border-border pt-3">
              <CompareCheckbox slug={p.slug} name={p.name} />
            </div>
          </div>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
