import { formatMonth, money, plansFor } from "./format";
import type { Currency, MarketCode, PricingPlan, Product } from "./types";

/*
 * Builds the "pricing compared" view model. Products are grouped by HOW they charge, because a flat
 * monthly plan, a per-user price and a base-plus-per-person price can't be compared on one scale.
 * Within a group every published plan is placed on a shared scale; quote-only products show a dated
 * third-party estimate instead. Prices are never converted between USD and CAD.
 */

export type PriceGroupKey = "flat" | "per_person" | "base_plus" | "quote";

/** Team size used to put base-plus-per-person plans on one scale. */
export const REFERENCE_TEAM = 10;

export interface PlanPoint {
  name: string;
  /** Position on the group scale (monthly, per person, or monthly at the reference team size). */
  value: number;
  label: string;
  entry: boolean;
}

export interface PriceRow {
  slug: string;
  name: string;
  logo?: string;
  rank: number;
  valueScore: number;
  currency: Currency;
  /** True when the visitor's market has no published prices and the other market's are shown. */
  fallback: boolean;
  tags: string[];
  start: { main: string; unit: string; sub?: string };
  sortValue: number;
  points: PlanPoint[];
  /** Plotted on the group scale (false when its currency differs from the scale's). */
  plotted: boolean;
  summary?: string;
  free: boolean;
  trial: boolean;
  demo: boolean;
  estimate?: { label: string; value: string; source?: { label: string; url: string } };
  cta: { href: string; label: string };
}

export interface PriceGroup {
  key: PriceGroupKey;
  title: string;
  description: string;
  scaleLabel?: string;
  scaleCurrency?: Currency;
  scaleMax?: number;
  ticks?: { value: number; label: string }[];
  rows: PriceRow[];
}

export interface PriceFact {
  label: string;
  value: string;
  detail?: string;
}

const FLAT = new Set(["month", "year"]);
const PER_PERSON = new Set(["user_month", "employee_month"]);

function familyOf(pl: PricingPlan): Exclude<PriceGroupKey, "quote"> | null {
  if (FLAT.has(pl.unit)) return "flat";
  if (PER_PERSON.has(pl.unit)) return "per_person";
  if (pl.unit === "base_plus_person") return "base_plus";
  return null;
}

/** The plan's position on its group's scale. */
function scaleValue(pl: PricingPlan): number {
  const a = pl.amount ?? 0;
  if (pl.unit === "year") return a / 12;
  if (pl.unit === "base_plus_person") return a + (pl.perPerson ?? 0) * REFERENCE_TEAM;
  return a;
}

const perWord = (pl: PricingPlan) => (pl.unit === "employee_month" ? "employee" : "user");

function planLabel(pl: PricingPlan): string {
  const a = pl.amount ?? 0;
  if (a === 0) return "Free";
  const m = (v: number) => money(v, pl.currency);
  switch (pl.unit) {
    case "year":
      return `${m(a)}/yr (about ${m(Math.round(a / 12))}/mo)`;
    case "user_month":
    case "employee_month":
      return `${m(a)}/${perWord(pl)}/mo`;
    case "base_plus_person":
      return `${m(scaleValue(pl))}/mo for ${REFERENCE_TEAM} people`;
    default:
      return `${m(a)}/mo`;
  }
}

function niceStep(raw: number) {
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-9)));
  const f = raw / pow;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
}

/** Amount with the currency symbol but no "CAD" suffix (the caller adds it once for a range). */
function bare(v: number, c: Currency) {
  return new Intl.NumberFormat(c === "CAD" ? "en-CA" : "en-US", { style: "currency", currency: c, minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 }).format(v);
}

function shortMoney(v: number, c: Currency) {
  const s = new Intl.NumberFormat(c === "CAD" ? "en-CA" : "en-US", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(v);
  return s;
}

function buildRow(p: Product, rank: number, market: MarketCode, cta: { href: string; label: string }): { row: PriceRow; group: PriceGroupKey } {
  const { plans, fallback } = plansFor(p, market);
  const currency: Currency = plans.find((pl) => pl.amount !== null)?.currency ?? plans[0]?.currency ?? (market === "CA" ? "CAD" : "USD");
  const paid = plans.filter((pl) => pl.amount !== null && pl.amount > 0);
  const freePlans = plans.filter((pl) => pl.amount === 0);
  const tags: string[] = [];
  if (!p.markets.includes(market)) tags.push(market === "US" ? "Canada only" : "US only");
  if (fallback) tags.push(market === "CA" ? "USD pricing" : "CAD pricing");

  const base = {
    slug: p.slug,
    name: p.name,
    logo: p.logo,
    rank,
    valueScore: p.scores.value,
    currency,
    fallback,
    tags,
    free: p.freeVersion || freePlans.length > 0,
    trial: p.freeTrial,
    demo: p.demo,
    cta,
    estimate: undefined as PriceRow["estimate"],
  };
  // Quote-only products lead with the entry estimate; priced products with quoted extras show the fullest one.
  const est = p.priceEstimate;
  if (est?.rows.length) {
    const quoteOnly = p.pricingStatus === "quote" || paid.length === 0;
    const r = quoteOnly ? est.rows[0] : est.rows[est.rows.length - 1];
    base.estimate = { label: r.label, value: r.value, source: est.sources[0] };
  }

  if (p.pricingStatus === "quote" || paid.length === 0) {
    const cheapest = [...paid].sort((a, b) => scaleValue(a) - scaleValue(b))[0];
    return {
      group: "quote",
      row: {
        ...base,
        start: { main: "Custom quote", unit: "", sub: cheapest ? `${cheapest.name} from ${planLabel(cheapest)}` : "No public price list" },
        sortValue: Infinity,
        points: [],
        plotted: false,
      },
    };
  }

  const entryPaid = [...paid].sort((a, b) => scaleValue(a) - scaleValue(b))[0];
  const group = familyOf(entryPaid) ?? "flat";
  const inGroup = plans.filter((pl) => pl.amount !== null && familyOf(pl) === group);
  const quoted = plans.filter((pl) => pl.amount === null).length;
  const sorted = [...inGroup].sort((a, b) => scaleValue(a) - scaleValue(b));
  const hasFree = sorted.some((pl) => pl.amount === 0);
  const points: PlanPoint[] = sorted.map((pl) => ({ name: pl.name, value: scaleValue(pl), label: planLabel(pl), entry: pl === entryPaid }));

  const m = (v: number) => money(v, entryPaid.currency);
  const billed = entryPaid.billing === "annual" ? " · billed annually" : "";
  let start: PriceRow["start"];
  if (group === "base_plus") {
    start = { main: m(entryPaid.amount as number), unit: "/month", sub: `+ ${m(entryPaid.perPerson ?? 0)} per person · ${entryPaid.name}` };
  } else if (group === "per_person") {
    start = { main: m(entryPaid.amount as number), unit: `/${perWord(entryPaid)}/month`, sub: `${entryPaid.name}${billed}` };
  } else if (entryPaid.unit === "year") {
    start = { main: m(entryPaid.amount as number), unit: "/year", sub: `${entryPaid.name} · about ${m(Math.round((entryPaid.amount as number) / 12))}/month` };
  } else {
    start = { main: m(entryPaid.amount as number), unit: "/month", sub: `${entryPaid.name}${billed}` };
  }
  if (hasFree) start = { main: "Free", unit: "", sub: `Free plan; paid from ${planLabel(entryPaid)}` };

  const values = points.map((pt) => pt.value);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const cur = entryPaid.currency;
  const yearly = sorted.some((pl) => pl.unit === "year");
  const unitShort = group === "per_person" ? `/${perWord(entryPaid)}/mo` : group === "base_plus" ? `/mo for ${REFERENCE_TEAM} people` : "/mo";
  const num = (v: number) => (v === 0 ? "Free" : bare(yearly ? Math.round(v) : v, cur));
  const suffix = `${cur === "CAD" ? " CAD" : ""}${unitShort}`;
  const range = lo === hi ? (lo === 0 ? "Free" : `${num(lo)}${suffix}`) : `${yearly ? "about " : ""}${num(lo)}–${num(hi)}${suffix}`;
  const summary = `${points.length} plan${points.length === 1 ? "" : "s"} · ${range}${yearly ? ", billed yearly" : ""}${quoted ? ` · ${quoted} more quoted` : ""}`;

  return {
    group,
    row: { ...base, currency: cur, start, sortValue: hasFree ? 0 : scaleValue(entryPaid), points, plotted: true, summary },
  };
}

const GROUP_COPY: Record<PriceGroupKey, { title: string; description: string }> = {
  flat: { title: "Flat subscription plans", description: "One price per plan, however many people use it. Yearly-only plans are placed by their monthly equivalent." },
  per_person: { title: "Priced per person", description: "You pay for every user or employee each month, so the bill grows with your headcount." },
  base_plus: { title: "Base fee plus a fee per person", description: `A monthly base fee plus a fee for each person paid. Plans are placed by their monthly cost for a ${REFERENCE_TEAM}-person team.` },
  quote: { title: "Quote-based pricing", description: "These vendors don't publish prices. Where a credible third-party estimate exists we show it with its source. It isn't a quote." },
};

export function buildPricingComparison(
  products: Product[],
  market: MarketCode,
  ctaFor: (p: Product) => { href: string; label: string },
  fallbackChecked?: string,
): { groups: PriceGroup[]; facts: PriceFact[] } {
  const buckets: Record<PriceGroupKey, PriceRow[]> = { flat: [], per_person: [], base_plus: [], quote: [] };
  products.forEach((p, i) => {
    const { row, group } = buildRow(p, i + 1, market, ctaFor(p));
    buckets[group].push(row);
  });

  const marketCurrency: Currency = market === "CA" ? "CAD" : "USD";
  const groups: PriceGroup[] = (Object.keys(buckets) as PriceGroupKey[])
    .filter((k) => buckets[k].length)
    .map((key) => {
      const rows = buckets[key];
      const g: PriceGroup = { key, ...GROUP_COPY[key], rows };
      if (key === "quote") return g;
      // Plot the group's majority currency (market currency wins ties); other rows stay unplotted.
      const counts = rows.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.currency]: (acc[r.currency] ?? 0) + 1 }), {});
      const scaleCurrency = (Object.keys(counts) as Currency[]).sort((a, b) => counts[b] - counts[a] || (a === marketCurrency ? -1 : 1))[0];
      rows.forEach((r) => (r.plotted = r.currency === scaleCurrency));
      // A shared scale only means something with at least two products on it.
      if (rows.filter((r) => r.plotted).length < 2) {
        rows.forEach((r) => (r.plotted = false));
        return g;
      }
      const peak = Math.max(1, ...rows.filter((r) => r.plotted).flatMap((r) => r.points.map((pt) => pt.value)));
      const step = niceStep(peak / 4);
      const scaleMax = Math.ceil(peak / step - 1e-9) * step;
      const ticks = Array.from({ length: Math.round(scaleMax / step) + 1 }, (_, i) => ({ value: i * step, label: shortMoney(i * step, scaleCurrency) }));
      const units = new Set(rows.flatMap((r) => (r.start.unit.includes("employee") ? ["employee"] : r.start.unit.includes("user") ? ["user"] : [])));
      const who = units.size === 1 ? [...units][0] : "person";
      const scaleLabel = key === "flat" ? "Monthly price" : key === "per_person" ? `Price per ${who} per month` : `Monthly cost for ${REFERENCE_TEAM} people`;
      return { ...g, scaleLabel, scaleCurrency, scaleMax, ticks };
    })
    .sort((a, b) => (a.key === "quote" ? 1 : b.key === "quote" ? -1 : b.rows.length - a.rows.length));

  /* Key facts */
  const all = groups.flatMap((g) => g.rows);
  const published = all.filter((r) => r.points.length > 0).length;
  const freeRows = all.filter((r) => r.free);
  const facts: PriceFact[] = [
    { label: "Publish their prices", value: `${published} of ${all.length}`, detail: all.length - published ? `${all.length - published} quote-based` : "All published" },
    {
      label: "Free plan",
      value: freeRows.length ? `${freeRows.length} product${freeRows.length === 1 ? "" : "s"}` : "None",
      detail: freeRows.length ? freeRows.slice(0, 3).map((r) => r.name).join(", ") + (freeRows.length > 3 ? " and more" : "") : all.some((r) => r.trial)
          ? `${all.filter((r) => r.trial).length} offer a free trial`
          : all.some((r) => r.demo)
            ? "Vendors offer demos instead"
            : undefined,
    },
  ];
  for (const key of ["flat", "base_plus", "per_person"] as const) {
    const g = groups.find((x) => x.key === key);
    const cands = (g?.rows ?? []).filter((r) => r.currency === marketCurrency && r.points.some((pt) => pt.value > 0));
    if (!cands.length) continue;
    const best = cands
      .map((r) => ({ r, pt: r.points.filter((pt) => pt.value > 0).sort((a, b) => a.value - b.value)[0] }))
      .sort((a, b) => a.pt.value - b.pt.value)[0];
    facts.push({
      label: key === "flat" ? "Lowest paid plan" : key === "base_plus" ? `Lowest for ${REFERENCE_TEAM} people` : "Lowest per-person price",
      value: key === "base_plus" ? `${money(best.pt.value, marketCurrency)}/mo` : best.pt.label.replace(/ \(about.*\)$/, ""),
      detail: `${best.r.name}, ${best.pt.name}`,
    });
    break;
  }
  const dates = all.length ? products.map((p) => p.pricingCheckedAt).filter((d): d is string => Boolean(d)).sort() : [];
  const checked = dates[dates.length - 1] ?? fallbackChecked;
  if (checked) facts.push({ label: "Prices checked", value: formatMonth(checked), detail: "From each vendor's site" });

  return { groups, facts };
}
