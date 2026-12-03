import { ProductLogo } from "@/components/brand/product-logo";
import { AffiliateCTA } from "@/components/review/affiliate-cta";
import { Byline } from "@/components/review/byline";
import { PriceChip } from "@/components/review/price-tag";
import { ProductSubnav } from "@/components/review/product-subnav";
import { ScoreBar } from "@/components/review/score";
import { UserRatingLine } from "@/components/review/user-reviews";
import { StickyProductBar } from "@/components/review/sticky-bar";
import { PageBar } from "@/components/site/page-bar";
import { SaveButton } from "@/components/site/save-button";
import { AwardBadge } from "@/components/ui/badge";
import { getAwardsForProduct, getCategory, getComparisonsForProduct } from "@/lib/data";
import { overallScore, scoreLabel } from "@/lib/scoring";
import { site } from "@/lib/site";
import type { Product } from "@/lib/types";
import { MarketFlags } from "@/components/brand/country-flag";

export function ProductHeader({ product, active, h1 }: { product: Product; active: "overview" | "pricing" | "alternatives"; h1: string }) {
  const category = getCategory(product.primaryCategory);
  const awards = getAwardsForProduct(product.slug);
  const score = overallScore(product);
  const comps = getComparisonsForProduct(product.slug);
  const compareHref = comps[0] ? `/compare/${comps[0].slug}` : `/compare?p=${[product.slug, ...product.alternatives.slice(0, 2)].join(",")}`;
  const crumbs = [
    ...(category ? [{ label: category.name, href: `/${category.slug}` }] : []),
    { label: product.name, href: active === "overview" ? undefined : `/reviews/${product.slug}` },
    ...(active !== "overview" ? [{ label: active === "pricing" ? "Pricing" : "Alternatives" }] : []),
  ];

  return (
    <>
      <PageBar crumbs={crumbs} />
      <section id="product-hero" className="border-b border-border bg-white">
        <div className="container-site pt-8 lg:pt-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex gap-5">
              <ProductLogo name={product.name} logo={product.logo} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  {awards.map((a) => (
                    <AwardBadge key={a.label} label={`${a.label}`} />
                  ))}
                </div>
                <h1 className="mt-2 font-display text-[32px] leading-[38px] font-bold tracking-[-0.02em] text-ink-900 md:text-[42px] md:leading-[50px]">{h1}</h1>
                <p className="mt-1 font-ui text-[14px] text-ink-600">
                  by {product.vendor.split(" (")[0]}
                  {product.founded ? ` · Founded ${product.founded}` : ""} · HQ {product.vendorHq.split(" (")[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <PriceChip product={product} />
                  <span className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-border bg-white px-3 font-ui text-[13px] text-ink-700">
                    <MarketFlags markets={product.markets} height={11} /> {product.markets.length === 2 ? "US & Canada" : product.markets[0] === "CA" ? "Canada" : "US only"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 rounded-lg border border-border bg-surface-subtle p-4 sm:w-auto sm:min-w-[320px]">
              <div className="flex items-center justify-between">
                <span className="font-ui text-[13px] font-semibold text-ink-900">{site.scoreName}</span>
                <span className="font-ui text-[13px] text-ink-600">{scoreLabel(score)}</span>
              </div>
              <ScoreBar score={score} size="lg" />
              <UserRatingLine slug={product.slug} />
              <div className="flex items-start gap-2">
                <AffiliateCTA product={product} placement="hero" size="lg" fullWidth className="flex-1" />
                <SaveButton slug={product.slug} name={product.name} className="h-12 w-12" />
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Byline updated={product.lastUpdated} method={product.testingMethod} />
          </div>
          <div className="mt-6 border-t border-border">
            <ProductSubnav slug={product.slug} active={active} compareHref={compareHref} />
          </div>
        </div>
      </section>
      <StickyProductBar
        watchId="product-hero"
        mobile={
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-ui text-[14px] font-semibold text-ink-900">{product.name}</p>
              <p className="font-ui text-[12px] text-ink-500 tabular">
                {site.scoreName} {score}/100
              </p>
            </div>
            <AffiliateCTA product={product} placement="mobile_bar" size="md" showCaption={false} />
          </div>
        }
      >
        <div className="flex items-center gap-3">
          <ProductLogo name={product.name} logo={product.logo} size="sm" />
          <div>
            <p className="font-display text-[17px] font-semibold text-ink-900">{product.name}</p>
            <p className="font-ui text-[12px] text-ink-500 tabular">
              {site.scoreName} {score}/100 · {scoreLabel(score)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SaveButton slug={product.slug} name={product.name} />
          <AffiliateCTA product={product} placement="sticky_rail" showCaption={false} />
        </div>
      </StickyProductBar>
    </>
  );
}
