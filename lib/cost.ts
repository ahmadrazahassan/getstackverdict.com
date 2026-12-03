import type { Currency, MarketCode, PricingPlan, Product } from "./types";

/* Inputs for the cost calculator: published "base fee + per-person fee" plans only. */

export interface CostPlan {
  name: string;
  base: number;
  perPerson: number;
}

export interface CostSeries {
  id: string;
  name: string;
  logo?: string;
  href?: string;
  /** Ordered from the vendor's entry plan to its most complete plan. */
  plans: CostPlan[];
  /** Published prices stop applying above this headcount; larger teams are quoted. */
  maxSize?: number;
  source?: string;
  checked?: string;
}

const isCostPlan = (pl: PricingPlan, market?: MarketCode) => pl.unit === "base_plus_person" && pl.amount !== null && (!market || pl.market === market);
const toCost = (pl: PricingPlan): CostPlan => ({ name: pl.name, base: pl.amount as number, perPerson: pl.perPerson ?? 0 });

/** One series per product, carrying all of its published plans in that market. */
export function productCostSeries(products: Product[], market: MarketCode): CostSeries[] {
  return products.flatMap((p) => {
    const plans = p.plans.filter((pl) => isCostPlan(pl, market)).map(toCost);
    if (!plans.length) return [];
    return [{ id: p.slug, name: p.name, logo: p.logo, href: `/reviews/${p.slug}`, plans, maxSize: p.listPriceMaxSize, source: p.pricingSource, checked: p.pricingCheckedAt }];
  });
}

/** One series per plan of a single product, in the first market where it publishes per-person prices. */
export function planCostSeries(p: Product): { series: CostSeries[]; currency: Currency } | null {
  const first = p.plans.find((pl) => isCostPlan(pl));
  if (!first) return null;
  const series = p.plans
    .filter((pl) => isCostPlan(pl, first.market))
    .map((pl) => ({ id: `${p.slug}:${pl.name}`, name: pl.name, plans: [toCost(pl)], maxSize: p.listPriceMaxSize, source: p.pricingSource, checked: p.pricingCheckedAt }));
  return { series, currency: first.currency };
}
