import type { MarketCode, PricingPlan, Product } from "./types";

// Whole amounts print without cents ($25); fractional amounts always print two decimals ($4.50, never $4.5)
const fmt = (locale: string, currency: "USD" | "CAD", cents: boolean) =>
  new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 });
const usdWhole = fmt("en-US", "USD", false);
const usdCents = fmt("en-US", "USD", true);
const cadWhole = fmt("en-CA", "CAD", false);
const cadCents = fmt("en-CA", "CAD", true);

export function money(amount: number, currency: "USD" | "CAD", opts?: { forceSuffix?: boolean; marketCurrency?: "USD" | "CAD" }) {
  const cents = !Number.isInteger(amount);
  if (currency === "CAD") return `${(cents ? cadCents : cadWhole).format(amount)} CAD`;
  const usd = (cents ? usdCents : usdWhole).format(amount);
  // USD shown to a Canadian visitor gets an explicit marker
  if (opts?.marketCurrency === "CAD" || opts?.forceSuffix) return `US${usd}`;
  return usd;
}

export function unitLabel(plan: PricingPlan): string {
  switch (plan.unit) {
    case "user_month":
      return "/user/month";
    case "employee_month":
      return "/employee/month";
    case "month":
      return "/month";
    case "year":
      return "/year";
    case "base_plus_person":
      return "/month";
    default:
      return "";
  }
}

export function planPrice(plan: PricingPlan): { main: string; unit: string; extra?: string } {
  if (plan.amount === null) return { main: "Custom quote", unit: "" };
  const main = money(plan.amount, plan.currency);
  if (plan.unit === "base_plus_person" && plan.perPerson !== undefined) {
    return { main, unit: "/month", extra: `+ ${money(plan.perPerson, plan.currency)} per person` };
  }
  return { main, unit: unitLabel(plan) };
}

/** Plans for a market; falls back to the other market's plans (marked) when a market has none. */
export function plansFor(product: Product, market: MarketCode): { plans: PricingPlan[]; fallback: boolean } {
  const local = product.plans.filter((p) => p.market === market);
  if (local.length > 0) return { plans: local, fallback: false };
  const other = product.plans.filter((p) => p.market !== market);
  return { plans: other, fallback: other.length > 0 };
}

/** Explains which market's prices are shown when the visitor's market has none published. */
export function fallbackNote(market: MarketCode): string {
  return market === "CA" ? "US pricing shown; CAD not published" : "Canadian pricing shown (CAD)";
}

export function startingPrice(product: Product, market: MarketCode): { label: string; unit: string; extra?: string; fallback: boolean } {
  if (product.pricingStatus === "quote") return { label: "Custom quote", unit: "", fallback: false };
  const { plans, fallback } = plansFor(product, market);
  const priced = plans.filter((p) => p.amount !== null && p.amount > 0);
  if (priced.length === 0) {
    if (plans.some((p) => p.amount === 0)) return { label: "Free plan", unit: "", fallback };
    return { label: product.pricingStatus === "pending" ? "See vendor pricing" : "Custom quote", unit: "", fallback };
  }
  const cheapest = priced.reduce((a, b) => ((a.amount ?? 0) <= (b.amount ?? 0) ? a : b));
  const p = planPrice(cheapest);
  return { label: p.main, unit: p.unit, extra: p.extra, fallback };
}

export function priceRange(product: Product, market: MarketCode): string {
  const { plans } = plansFor(product, market);
  const priced = plans.filter((p) => p.amount !== null && p.amount > 0);
  if (product.pricingStatus === "quote" || priced.length === 0) return "Custom quote";
  const amounts = priced.map((p) => p.amount as number);
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  const cur = priced[0].currency;
  const unit = unitLabel(priced[0]);
  if (min === max) return `${money(min, cur)}${unit}`;
  return `${money(min, cur)}–${money(max, cur)}${unit}`;
}

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export function formatDate(iso: string): string {
  return dateFmt.format(new Date(iso));
}

export function formatMonth(iso: string): string {
  return monthFmt.format(new Date(iso));
}

export function initials(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

const CHART_LABELS: Record<string, string> = {
  "RUN Powered by ADP": "ADP RUN",
  "Microsoft Dynamics 365 Business Central": "Business Central",
  "Oracle NetSuite": "NetSuite",
  "Acumatica Cloud ERP": "Acumatica",
  "Trimble Viewpoint Spectrum": "Viewpoint Spectrum",
  "Blackbaud Financial Edge NXT": "Financial Edge NXT",
  "Sage 300 Construction and Real Estate": "Sage 300 CRE",
  "Sage Payroll (Canada)": "Sage Payroll",
  "Sage 50 Accounting": "Sage 50",
};

/** Short product name for dense chart labels (the full name stays in tooltips and tables). */
export function chartLabel(name: string): string {
  return CHART_LABELS[name] ?? name;
}
