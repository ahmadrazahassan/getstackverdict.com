import type { Category, CategorySlug, Comparison, Guide, GuideTopic, MarketCode, Product } from "@/lib/types";
import { overallScore } from "@/lib/scoring";
import { categories, plannedCategories } from "./categories";
import { comparisons } from "./comparisons";
import { guides } from "./guides";
import { LOGOS, PATCHES } from "./patches";
import { midmarketProducts } from "./products-midmarket";
import { expansionProducts } from "./products-expansion";
import { industryProducts } from "./products-industry";
import { peopleProducts } from "./products-people";
import { sageProducts } from "./products-sage";
import { smbProducts } from "./products-smb";
import { expansionReviewBodies } from "./reviews-expansion";
import { otherReviewBodies } from "./reviews-other";
import { sageReviewBodies } from "./reviews-sage";

/*
 * Catalog repository.
 * v1 reads the editorial catalog from typed seed files (content-as-code).
 * Supabase stores dynamic data (clicks, newsletter, shortlist submissions, user reviews).
 * When the admin CMS lands, these functions switch to Supabase queries with the same signatures.
 */

const reviewBodies: Record<string, string> = { ...otherReviewBodies, ...expansionReviewBodies, ...sageReviewBodies };

function assemble(p: Product): Product {
  const { addPlans, ...patch } = PATCHES[p.slug] ?? {};
  return {
    ...p,
    ...patch,
    logo: p.logo ?? LOGOS[p.slug],
    plans: [...(patch.plans ?? p.plans), ...(addPlans ?? [])],
    reviewBody: reviewBodies[p.slug] ?? p.reviewBody,
  };
}

export const products: Product[] = [...sageProducts, ...midmarketProducts, ...smbProducts, ...peopleProducts, ...industryProducts, ...expansionProducts].map(assemble);

export const SAGE_SLUGS = sageProducts.map((p) => p.slug);

export function getSageProducts(): Product[] {
  return products.filter((p) => SAGE_SLUGS.includes(p.slug));
}

const bySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}

export function requireProducts(slugs: string[]): Product[] {
  return slugs.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p));
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryProducts(slug: CategorySlug, market?: MarketCode): Product[] {
  return products
    .filter((p) => p.categories.includes(slug))
    .filter((p) => (market ? p.markets.includes(market) : true))
    .sort((a, b) => overallScore(b) - overallScore(a) || a.name.localeCompare(b.name));
}

export function getComparisons(): Comparison[] {
  return comparisons;
}

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getComparisonsForProduct(slug: string): Comparison[] {
  return comparisons.filter((c) => c.a === slug || c.b === slug);
}

export const GUIDE_TOPICS: Record<GuideTopic, { label: string; description: string }> = {
  sage: { label: "Sage guides", description: "Pricing, implementation and migration guides for Sage Intacct, Sage 50 and the rest of the Sage lineup." },
  accounting: { label: "Accounting & close", description: "Month-end close, consolidation, revenue recognition and when to outgrow your ledger." },
  erp: { label: "ERP & migrations", description: "Choosing ERP, replacing end-of-life systems and planning a migration." },
  payroll: { label: "Payroll & HR", description: "US and Canadian payroll rules, rates and the software that handles them." },
  tax: { label: "Tax & compliance", description: "Sales tax, GST/HST/PST/QST and the automation that keeps you compliant." },
  industry: { label: "Industry guides", description: "Construction, nonprofit and other industries with specialized accounting needs." },
};

const guideOrder = (a: Guide, b: Guide) => b.updated.localeCompare(a.updated) || Number(Boolean(b.trending)) - Number(Boolean(a.trending));

export function getGuides(): Guide[] {
  return guides;
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getTrendingGuides(): Guide[] {
  return guides.filter((g) => g.trending).sort(guideOrder);
}

export function getGuidesByTopic(topic: GuideTopic): Guide[] {
  return guides.filter((g) => g.topic === topic);
}

/** Explicit cross-links first, then same-topic guides, then guides sharing a product. */
export function getRelatedGuides(g: Guide, n = 3): Guide[] {
  const picked: Guide[] = [];
  const add = (x: Guide | undefined) => {
    if (x && x.slug !== g.slug && !picked.some((p) => p.slug === x.slug)) picked.push(x);
  };
  (g.relatedGuides ?? []).forEach((s) => add(getGuide(s)));
  guides.filter((x) => x.topic && x.topic === g.topic).forEach(add);
  guides.filter((x) => x.related.some((r) => g.related.includes(r))).forEach(add);
  return picked.slice(0, n);
}

/** Guides that recommend or discuss a product, for internal links from review pages. */
export function getGuidesForProduct(slug: string, n = 4): Guide[] {
  return guides.filter((g) => g.related.includes(slug)).sort(guideOrder).slice(0, n);
}

export function getAwardsForProduct(slug: string): { category: Category; label: string }[] {
  return categories.flatMap((c) => c.awards.filter((a) => a.product === slug).map((a) => ({ category: c, label: a.label })));
}

export function productCount(): number {
  return products.length;
}

export function pricesCheckedCount(): number {
  return products.filter((p) => p.pricingStatus === "checked").length;
}

export interface SearchItem {
  type: "Software" | "Category" | "Comparison" | "Guide";
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

export function searchIndex(): SearchItem[] {
  return [
    ...products.map((p): SearchItem => ({ type: "Software", title: p.name, subtitle: p.vendor, href: `/reviews/${p.slug}`, keywords: `${p.name} ${p.vendor} ${p.tagline} ${p.categories.join(" ")}` })),
    ...categories.map((c): SearchItem => ({ type: "Category", title: c.name, subtitle: c.description, href: `/${c.slug}`, keywords: `${c.name} ${c.shortName}` })),
    ...categories.filter((c) => c.canada).map((c): SearchItem => ({ type: "Category", title: `${c.name} in Canada`, subtitle: "CAD pricing and Canadian picks", href: `/ca/${c.slug}`, keywords: `${c.name} canada cad gst hst` })),
    ...comparisons.map((c): SearchItem => ({ type: "Comparison", title: c.title, subtitle: c.dek, href: `/compare/${c.slug}`, keywords: `${c.title} vs versus` })),
    { type: "Guide", title: "Sage software guide: every Sage product compared", subtitle: "Sage Intacct, Sage 50, Sage Accounting, Payroll, HR, 100, 300, X3 and construction", href: "/sage", keywords: "sage products lineup intacct 50 accounting payroll hr x3 300 100 contractor" },
    ...guides.map((g): SearchItem => ({ type: "Guide", title: g.title, subtitle: g.dek, href: `/guides/${g.slug}`, keywords: g.title })),
  ];
}

export function getPlannedCategories(): string[] {
  return plannedCategories;
}
