import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight, Check, ClipboardText, Minus } from "@/components/icons";
import { WithMarket } from "@/components/market/with-market";
import { CompareCheckbox } from "@/components/site/compare-controls";
import { SaveButton } from "@/components/site/save-button";
import { AwardBadge } from "@/components/ui/badge";
import { getAwardsForProduct } from "@/lib/data";
import { fallbackNote, planPrice, plansFor } from "@/lib/format";
import { overallScore } from "@/lib/scoring";
import type { MarketCode, Product } from "@/lib/types";
import { AffiliateCTA } from "./affiliate-cta";
import { CardTabs } from "./card-tabs";
import { PriceTag } from "./price-tag";
import { ProsCons } from "./pros-cons";
import { ScoreBar } from "./score";
import { CountryFlag } from "@/components/brand/country-flag";

function Flag({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2 font-ui text-[13px] text-ink-700">
      {ok ? <Check size={15} weight="bold" className="text-green-700" aria-hidden /> : <Minus size={15} className="text-ink-400" aria-hidden />}
      <span>
        {children}
        <span className="sr-only">{ok ? ": yes" : ": no"}</span>
      </span>
    </li>
  );
}

export function ProductCard({ product, rank, awardLabel, market }: { product: Product; rank?: number; awardLabel?: string; market?: MarketCode }) {
  const score = overallScore(product);
  const awards = getAwardsForProduct(product.slug);
  const badge = awardLabel ?? awards[0]?.label;

  const overview = (
    <div className="space-y-4">
      <div className="rounded-lg bg-surface-subtle p-4">
        <p className="mb-1.5 flex items-center gap-2 font-ui text-[14px] font-semibold text-ink-900">
          <ClipboardText size={17} className="text-blue-500" aria-hidden /> Our take
        </p>
        <p className="font-body text-[15px] leading-6 text-ink-700">{product.ourTake}</p>
        <Link href={`/reviews/${product.slug}`} className="mt-2 inline-flex items-center gap-1 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
          Read full review <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
      <ProsCons pros={product.pros.slice(0, 3)} cons={product.cons.slice(0, 3)} compact />
    </div>
  );

  const features = (
    <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {product.features.slice(0, 6).map((f) => (
        <li key={f.name} className="flex gap-2 font-ui text-[14px] text-ink-700">
          <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden />
          <span>
            <span className="font-semibold text-ink-900">{f.name}.</span> {f.detail}
          </span>
        </li>
      ))}
    </ul>
  );

  const pricing = (
    <WithMarket force={market}>
      {(m) => {
        const { plans, fallback } = plansFor(product, m);
        return (
          <div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {plans.slice(0, 4).map((pl) => {
                const p = planPrice(pl);
                return (
                  <li key={pl.name + pl.market} className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <span className="font-ui text-[14px] font-semibold text-ink-900">{pl.name}</span>
                    <span className="text-right font-ui text-[14px] text-ink-700 tabular">
                      <span className="font-semibold text-ink-900">{p.main}</span>
                      {p.unit}
                      {p.extra ? <span className="block text-[12px] text-ink-500">{p.extra}</span> : null}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 font-ui text-[12px] text-ink-500">
              {fallback ? `${fallbackNote(m)}. ` : ""}
              {product.pricingNote}
            </p>
          </div>
        );
      }}
    </WithMarket>
  );

  return (
    <article className="group/card overflow-hidden rounded-lg border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#C9D6EE] hover:shadow-sm">
      <div className="grid lg:grid-cols-[1fr_232px]">
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <ProductLogo name={product.name} logo={product.logo} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {rank ? <span className="font-display text-[15px] font-semibold text-ink-400 tabular">#{rank}</span> : null}
                <h3 className="font-display text-[20px] leading-7 font-semibold text-ink-900">
                  <Link href={`/reviews/${product.slug}`} className="hover:text-blue-500">
                    {product.name}
                  </Link>
                </h3>
                {badge ? <AwardBadge label={badge} /> : null}
              </div>
              <ScoreBar score={score} size="sm" showLabel className="mt-2 max-w-[340px]" />
            </div>
            <SaveButton slug={product.slug} name={product.name} className="hidden sm:inline-flex" />
          </div>

          <p className="mt-4 font-ui text-[14px] text-ink-700">
            <span className="font-semibold text-ink-900">Best for: </span>
            <span className="rounded-sm bg-surface-subtle px-2 py-1">{product.bestFor}</span>
          </p>

          <div className="mt-4">
            <CardTabs
              tabs={[
                { label: "Overview", content: overview },
                { label: "Features", content: features },
                { label: "Pricing", content: pricing },
              ]}
            />
          </div>
        </div>

        <aside className="flex flex-col gap-4 border-t border-border bg-white p-5 sm:p-6 lg:border-t-0 lg:border-l">
          <PriceTag product={product} market={market} />
          <AffiliateCTA product={product} placement="listing_card" fullWidth />
          <ul className="space-y-1.5">
            <Flag ok={product.freeTrial}>Free trial</Flag>
            <Flag ok={product.freeVersion}>Free version</Flag>
            <Flag ok={product.demo}>Demo available</Flag>
          </ul>
          {product.markets.includes("CA") ? (
            <p className="inline-flex items-center gap-1.5 font-ui text-[12px] font-medium text-ink-600">
              <CountryFlag code="CA" height={11} /> Available in Canada
            </p>
          ) : (
            <p className="inline-flex items-center gap-1.5 font-ui text-[12px] font-medium text-ink-500">
              <CountryFlag code="US" height={11} /> US only
            </p>
          )}
          <div className="mt-auto flex items-center justify-between">
            <CompareCheckbox slug={product.slug} name={product.name} />
            <SaveButton slug={product.slug} name={product.name} className="sm:hidden" />
          </div>
        </aside>
      </div>
    </article>
  );
}
