import Image from "next/image";
import Link from "next/link";
import { CostCalculator } from "@/components/charts/cost-calculator";
import { ValueMap } from "@/components/charts/value-map";
import { ArrowRight, ClipboardText, ListChecks, MapPin } from "@/components/icons";
import { AwardBlock } from "@/components/review/award-block";
import { BuyersGuide } from "@/components/review/buyers-guide";
import { ComparisonsGrid } from "@/components/review/comparisons-grid";
import { FaqList } from "@/components/review/faq";
import { Leaderboard } from "@/components/review/leaderboard";
import { Listing, type ListingItem } from "@/components/review/listing";
import { PricingComparison } from "@/components/review/pricing";
import { ProductCard } from "@/components/review/product-card";
import { ProductRow } from "@/components/review/product-row";
import { Byline } from "@/components/review/byline";
import { TableOfContents } from "@/components/review/toc";
import { PageBar } from "@/components/site/page-bar";
import { ctaLabel } from "@/components/review/affiliate-cta";
import { getCategoryProducts, getComparison, getGuide, getProduct } from "@/lib/data";
import { productCostSeries } from "@/lib/cost";
import { chartLabel, formatMonth, initials } from "@/lib/format";
import { CRITERIA, METHODOLOGY_VERSION, overallScore } from "@/lib/scoring";
import { jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Category, MarketCode } from "@/lib/types";
import { CountryFlag } from "@/components/brand/country-flag";

export function CategoryTemplate({ category, market }: { category: Category; market?: MarketCode }) {
  const isCanada = market === "CA";
  const products = getCategoryProducts(category.slug, isCanada ? "CA" : undefined);
  const topPicks = (isCanada ? category.canada?.topPicks : category.topPicks) ?? [];
  const awards = isCanada ? category.awards.filter((a) => getProduct(a.product)?.markets.includes("CA")) : category.awards;
  const comps = category.comparisons.map(getComparison).filter((c) => c !== undefined);
  const guides = category.guides.map(getGuide).filter((g) => g !== undefined);
  const faqs = isCanada ? [...(category.canada?.faqs ?? []), ...category.faqs.slice(0, 2)] : category.faqs;
  const year = site.editorialYear;
  const title = isCanada ? `Best ${category.name} in Canada for ${year}` : `Best ${category.name} of ${year}`;
  const cost = productCostSeries(products, isCanada ? "CA" : "US");

  const toc = [
    { id: "top-picks", label: "Our top picks" },
    { id: "all-software", label: "All software" },
    { id: "leaderboard", label: `${site.awardName}s leaderboard` },
    { id: "value-map", label: "Value map" },
    ...(cost.length >= 2 ? [{ id: "cost-calculator", label: "Cost calculator" }] : []),
    ...(awards.length ? [{ id: "awards", label: "Award winners" }] : []),
    { id: "pricing", label: "Pricing compared" },
    { id: "buyers-guide", label: "Buyer's guide" },
    { id: "faq", label: "FAQs" },
    ...(comps.length ? [{ id: "comparisons", label: "Popular comparisons" }] : []),
  ];

  const items: ListingItem[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    score: overallScore(p),
    value: p.scores.value,
    ease: p.scores.ease_of_use,
    freeTrial: p.freeTrial,
    freeVersion: p.freeVersion,
    canada: p.markets.includes("CA"),
    small: p.segments.includes("small"),
    mid: p.segments.includes("mid") || p.segments.includes("enterprise"),
    quote: p.pricingStatus === "quote",
  }));
  const awardFor = new Map(category.awards.map((a) => [a.product, a.label]));
  const cards = Object.fromEntries(products.map((p, i) => [p.slug, <ProductCard key={p.slug} product={p} rank={i + 1} awardLabel={awardFor.get(p.slug)} market={market} />]));

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "SoftwareApplication", name: p.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${site.url}/reviews/${p.slug}` },
    })),
  };

  return (
    <>
      <PageBar crumbs={isCanada ? [{ label: "Canada", href: "/ca/accounting-software" }, { label: category.name }] : [{ label: "Categories", href: "/categories" }, { label: category.name }]} />

      <section className="border-b border-border bg-white">
        <div className="container-site grid gap-8 py-10 lg:grid-cols-[1fr_380px] lg:items-center lg:py-12">
          <div>
            {isCanada ? (
              <p className="mb-3 inline-flex items-center gap-1.5 eyebrow text-blue-500">
                <CountryFlag code="CA" height={11} /> Canada edition · Prices in CAD where published
              </p>
            ) : (
              <p className="mb-3 eyebrow text-blue-500">{category.shortName} software rankings</p>
            )}
            <h1 className="font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">{title}</h1>
            <div className="mt-5">
              <Byline updated={category.lastUpdated} />
            </div>
            <p className="mt-6 max-w-[68ch] font-body text-[18px] leading-[30px] text-ink-700">{isCanada ? category.canada?.intro : category.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-ui text-[13px] text-ink-600">
              <li className="inline-flex items-center gap-1.5">
                <ListChecks size={16} className="text-blue-500" aria-hidden /> {products.length} products evaluated
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ClipboardText size={16} className="text-blue-500" aria-hidden /> 9 criteria · methodology v{METHODOLOGY_VERSION}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin size={16} className="text-blue-500" aria-hidden /> Prices checked {formatMonth(category.lastUpdated)}
              </li>
            </ul>
          </div>
          {category.image ? (
            <figure className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border border-border lg:block">
              <Image src={category.image.src} alt={category.image.alt} fill sizes="380px" className="object-cover" priority />
            </figure>
          ) : null}
        </div>
      </section>

      <div className="container-site grid gap-10 py-10 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-12">
        <aside>
          <TableOfContents items={toc} />
        </aside>

        <div className="min-w-0 space-y-16">
          <section id="top-picks" className="scroll-mt-28">
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">Our top picks at a glance</h2>
            <p className="mt-2 font-body text-[16px] text-ink-600">Short on time? These are the best fits by business type.</p>
            <ul className="mt-5 overflow-hidden rounded-lg border border-border bg-white">
              {topPicks.map((t) => {
                const p = getProduct(t.product);
                return p ? <ProductRow key={t.label} product={p} label={t.label} market={market} /> : null;
              })}
            </ul>
          </section>

          <section id="all-software" className="scroll-mt-28">
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">
              {category.name} <span className="font-ui text-[18px] font-medium text-ink-500">({products.length} products)</span>
            </h2>
            <div className="mt-5">
              <Listing items={items} cards={cards} hideCanadaFilter={isCanada} />
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-border bg-surface-subtle">
            <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
              <div>
                <p className="eyebrow text-blue-500">Free · 2 minutes · no sign-up</p>
                <p className="mt-2 font-display text-[24px] leading-8 font-semibold text-ink-900">Not sure where to start? Get a personalized shortlist.</p>
                <p className="mt-2 max-w-xl font-body text-[16px] leading-7 text-ink-700">Answer five questions about your business, location and budget. We&apos;ll match you to the three best-fit products using our scores, never paid placements.</p>
              </div>
              <Link href={`/shortlist?category=${category.slug}`} className="btn btn-primary btn-lg">
                <span>Start my shortlist</span>
                <span className="btn-icon-trailing inline-flex">
                  <ArrowRight size={17} weight="bold" aria-hidden />
                </span>
              </Link>
            </div>
          </section>

          <section id="leaderboard" className="scroll-mt-28">
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">
              {site.name} {site.awardName}s {year}
            </h2>
            <p className="mt-2 font-body text-[16px] text-ink-600">Ranked by Verdict Score. Expand a row to see how it scored on each criterion.</p>
            <div className="mt-5">
              <Leaderboard
                rows={products.map((p) => ({
                  slug: p.slug,
                  name: p.name,
                  initials: initials(p.name),
                  logo: p.logo,
                  score: overallScore(p),
                  label: category.awards.find((a) => a.product === p.slug)?.label,
                  criteria: CRITERIA.map((c) => ({ label: c.label, score: p.scores[c.key] })),
                  ctaHref: `/go/${p.slug}?p=leaderboard`,
                  ctaLabel: ctaLabel(p),
                }))}
              />
            </div>
          </section>

          <section id="value-map" className="scroll-mt-28 space-y-6">
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">Score versus value</h2>
            <ValueMap
              points={products.map((p) => ({
                slug: p.slug,
                name: p.name,
                label: chartLabel(p.name),
                logo: p.logo,
                score: overallScore(p),
                value: p.scores.value,
                pick: topPicks.find((t) => t.product === p.slug)?.label,
              }))}
            />
          </section>

          {cost.length >= 2 ? (
            <section id="cost-calculator" className="scroll-mt-28 space-y-6">
              <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">What payroll will cost your team</h2>
              <CostCalculator
                series={cost}
                currency={isCanada ? "CAD" : "USD"}
                title={isCanada ? "Payroll cost calculator (CAD)" : "Payroll cost calculator"}
                description={`Compare the published ${isCanada ? "Canadian" : "US"} list prices of payroll providers that charge a monthly base fee plus a fee per person paid.`}
              />
            </section>
          ) : null}

          {awards.length ? (
            <section id="awards" className="scroll-mt-28 space-y-12">
              <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">Award winners and why we chose them</h2>
              {awards.map((a) => {
                const p = getProduct(a.product);
                return p ? <AwardBlock key={a.label} award={a} product={p} market={market} /> : null;
              })}
            </section>
          ) : null}

          <section id="pricing" className="scroll-mt-28">
            <h2 className="font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">How pricing compares</h2>
            <p className="mt-2 max-w-[70ch] font-body text-[16px] leading-7 text-ink-700">{category.pricingExplainer}</p>
            <div className="mt-5">
              <PricingComparison products={products} caption={`${category.name} pricing compared`} market={market} checked={category.lastUpdated} />
            </div>
          </section>

          <section id="buyers-guide" className="scroll-mt-28">
            <BuyersGuide
              eyebrow={isCanada ? "Canada buyer's guide" : "Buyer's guide"}
              title={isCanada ? `Buying ${category.shortName.toLowerCase()} software in Canada` : `${category.name} buyer's guide`}
              source={isCanada ? (category.canada?.guide ?? "") : category.buyersGuide}
              guides={guides}
              updated={category.lastUpdated}
            />
          </section>

          <section id="faq" className="scroll-mt-28">
            <h2 className="mb-4 font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">Frequently asked questions</h2>
            <FaqList faqs={faqs} />
          </section>

          {comps.length ? (
            <section id="comparisons" className="scroll-mt-28">
              <h2 className="mb-5 font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px]">Popular comparisons</h2>
              <ComparisonsGrid items={comps} />
            </section>
          ) : null}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemListLd) }} />
    </>
  );
}
