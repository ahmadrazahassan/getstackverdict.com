import { WithMarket } from "@/components/market/with-market";
import { cn } from "@/lib/cn";
import { fallbackNote, formatMonth, priceRange, startingPrice } from "@/lib/format";
import type { MarketCode, Product } from "@/lib/types";
import { CountryFlag } from "@/components/brand/country-flag";

/** "Starting at $38/month" in the visitor's market currency. */
export function PriceTag({ product, className, align = "left", market: force }: { product: Product; className?: string; align?: "left" | "right"; market?: MarketCode }) {
  return (
    <WithMarket force={force}>
      {(market) => {
        const p = startingPrice(product, market);
        const notSold = !product.markets.includes(market);
        return (
          <div className={cn(align === "right" && "text-right", className)}>
            <p className="font-ui text-[12px] font-medium text-ink-500">{p.label === "Custom quote" || p.label === "Free plan" || p.label === "See vendor pricing" ? "Pricing" : "Starting at"}</p>
            <p className="font-display text-[20px] leading-7 font-semibold text-ink-900 tabular">
              {p.label}
              {p.unit ? <span className="font-ui text-[13px] font-medium text-ink-500">{p.unit}</span> : null}
            </p>
            {p.extra ? <p className="font-ui text-[12px] text-ink-600">{p.extra}</p> : null}
            {p.fallback ? (
              <p className="mt-0.5 flex items-center gap-1.5 font-ui text-[11px] text-ink-500">
                <CountryFlag code={market === "CA" ? "US" : "CA"} height={9} />
                {fallbackNote(market)}
              </p>
            ) : null}
            {notSold ? (
              <p className="mt-0.5 flex items-center gap-1.5 font-ui text-[11px] text-ink-500">
                <CountryFlag code={market} height={9} />
                Not sold in {market === "CA" ? "Canada" : "the US"}
              </p>
            ) : null}
          </div>
        );
      }}
    </WithMarket>
  );
}

/** One-line starting price for dense lists, e.g. "From $132.17/month" or "Custom quote". */
export function PriceInline({ product, className, market: force }: { product: Product; className?: string; market?: MarketCode }) {
  return (
    <WithMarket force={force}>
      {(market) => {
        const p = startingPrice(product, market);
        const quote = p.label === "Custom quote" || p.label === "See vendor pricing" || p.label === "Free plan";
        // Abbreviated units keep dense lists to one line
        const unit = p.unit.replace("/employee/month", "/emp/mo").replace("/user/month", "/user/mo").replace("/month", "/mo").replace("/year", "/yr");
        return (
          <span className={cn("font-ui text-[12px] leading-4 text-ink-500 tabular", className)}>
            {quote ? (
              p.label
            ) : (
              <>
                From <span className="font-semibold text-ink-800">{p.label}</span>
                {unit}
              </>
            )}
          </span>
        );
      }}
    </WithMarket>
  );
}

export function PriceChip({ product, market: force }: { product: Product; market?: MarketCode }) {
  return (
    <WithMarket force={force}>
      {(market) => {
        const plans = product.plans.filter((pl) => pl.market === market);
        const count = plans.length || product.plans.filter((pl) => pl.market === "US").length;
        return (
          <span className="inline-flex h-8 items-center gap-2 rounded-sm border border-border bg-white px-3 font-ui text-[13px] text-ink-700">
            <span className="font-semibold text-ink-900 tabular">{priceRange(product, market)}</span>
            {count > 1 ? <span className="text-ink-500">· {count} plans</span> : null}
            {product.pricingCheckedAt ? <span className="hidden text-ink-500 sm:inline">· checked {formatMonth(product.pricingCheckedAt)}</span> : null}
          </span>
        );
      }}
    </WithMarket>
  );
}
