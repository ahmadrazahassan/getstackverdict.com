import { Check, SealCheck } from "@/components/icons";
import { WithMarket } from "@/components/market/with-market";
import { formatDate, planPrice, plansFor } from "@/lib/format";
import { buildPricingComparison } from "@/lib/pricing-compare";
import type { MarketCode, Product } from "@/lib/types";
import { AffiliateCTA, ctaLabel } from "./affiliate-cta";
import { PricingCompareView } from "./pricing-compare-view";
import { CountryFlag } from "@/components/brand/country-flag";

export function PlanCards({ product, market: force }: { product: Product; market?: MarketCode }) {
  return (
    <WithMarket force={force}>
      {(market) => {
        const { plans, fallback } = plansFor(product, market);
        return (
          <div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {plans.map((pl) => {
                const p = planPrice(pl);
                return (
                  <div key={pl.name + pl.market} className="flex flex-col rounded-lg border border-border bg-white">
                    <div className="rounded-t-lg border-b border-border bg-surface-subtle p-5">
                      <p className="font-ui text-[15px] font-semibold text-ink-900">{pl.name}</p>
                      <p className="mt-1 font-display text-[26px] leading-8 font-semibold text-ink-900 tabular">
                        {p.main}
                        <span className="font-ui text-[13px] font-medium text-ink-500"> {p.unit}</span>
                      </p>
                      {p.extra ? <p className="font-ui text-[13px] text-ink-600">{p.extra}</p> : null}
                      {pl.billing ? <p className="mt-1 font-ui text-[12px] text-ink-500">{pl.billing === "annual" ? "Billed annually" : "Billed monthly"}</p> : null}
                      {pl.note ? <p className="mt-1 font-ui text-[12px] leading-[18px] text-ink-600">{pl.note}</p> : null}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-2 font-ui text-[13px] font-semibold text-ink-900">Includes</p>
                      <ul className="mb-5 space-y-2">
                        {pl.highlights.map((h) => (
                          <li key={h} className="flex gap-2 font-ui text-[14px] text-ink-700">
                            <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto">
                        <AffiliateCTA product={product} placement="pricing_card" variant="secondary" fullWidth showCaption={false} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <PriceSourceNote product={product} fallback={fallback} market={market} />
          </div>
        );
      }}
    </WithMarket>
  );
}

export function PriceSourceNote({ product, fallback, market }: { product: Product; fallback?: boolean; market?: MarketCode }) {
  return (
    <div className="mt-4 flex flex-col gap-1 rounded-md border border-dashed border-border-strong p-3 font-ui text-[13px] leading-5 text-ink-600">
      {product.pricingCheckedAt ? (
        <p className="flex items-center gap-1.5 font-medium text-ink-800">
          <SealCheck size={15} className="text-blue-500" aria-hidden /> Price checked {formatDate(product.pricingCheckedAt)}
          {product.pricingSource ? (
            <>
              {" "}
              ·{" "}
              <a href={product.pricingSource} target="_blank" rel="nofollow noopener" className="text-blue-500 underline underline-offset-2">
                source
              </a>
            </>
          ) : null}
        </p>
      ) : null}
      {fallback && market ? (
        <p className="flex items-center gap-2">
          <CountryFlag code={market === "CA" ? "US" : "CA"} height={11} />
          {market === "CA" ? "US pricing shown because the vendor doesn’t publish CAD prices." : "Canadian (CAD) pricing shown because this product isn’t sold in the US."}
        </p>
      ) : null}
      {product.pricingNote ? <p>{product.pricingNote}</p> : null}
    </div>
  );
}

/**
 * Category or peer pricing comparison. Built per market on the server (US by default, CAD for Canadian
 * visitors or /ca pages) and rendered by an interactive client view.
 */
export function PricingComparison({
  products,
  caption,
  market: force,
  checked,
  controls = true,
  showFacts = true,
}: {
  products: Product[];
  caption?: string;
  market?: MarketCode;
  /** Fallback "prices checked" date when products carry none. */
  checked?: string;
  controls?: boolean;
  showFacts?: boolean;
}) {
  return (
    <WithMarket force={force}>
      {(market) => {
        const { groups, facts } = buildPricingComparison(products, market, (p) => ({ href: `/go/${p.slug}?p=compare_table`, label: ctaLabel(p) }), checked);
        return <PricingCompareView groups={groups} facts={facts} caption={caption} controls={controls} showFacts={showFacts} />;
      }}
    </WithMarket>
  );
}
