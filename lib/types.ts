export type MarketCode = "US" | "CA";
export type Currency = "USD" | "CAD";

export type CategorySlug =
  | "accounting-software"
  | "erp-software"
  | "payroll-software"
  | "hr-software"
  | "construction-accounting-software"
  | "nonprofit-accounting-software";

export type CategoryGroup = "finance" | "people" | "operations" | "industry";

export type CriterionKey =
  | "functionality"
  | "ease_of_use"
  | "value"
  | "implementation"
  | "support"
  | "integrations"
  | "scalability"
  | "security"
  | "na_fit";

export type PriceUnit = "month" | "user_month" | "employee_month" | "base_plus_person" | "year" | "quote";

export interface Source {
  label: string;
  url: string;
}

/** Third-party cost estimates for quote-only products (always labeled as estimates). */
export interface PriceEstimate {
  summary: string;
  rows: { label: string; value: string }[];
  sources: Source[];
}

export interface PricingPlan {
  name: string;
  market: MarketCode;
  /** null = custom quote */
  amount: number | null;
  currency: Currency;
  unit: PriceUnit;
  /** Per-person add-on for base_plus_person pricing */
  perPerson?: number;
  billing?: "monthly" | "annual";
  highlights: string[];
  note?: string;
}

export type CtaKind = "visit" | "demo" | "pricing" | "trial";

export interface AffiliateLink {
  network: "impact" | "partnerstack" | "cj" | "direct";
  /** Tracking URL from the network dashboard. Empty until approved. */
  url: string;
  active: boolean;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Topic {
  label: string;
  sentiment: "positive" | "negative";
  detail: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Shorter name people actually search for, used in page titles (e.g. "Sage 300 CRE") */
  seoName?: string;
  /** Official brand logo in /public/logos (from the vendor's own site) */
  logo?: string;
  vendor: string;
  priceEstimate?: PriceEstimate;
  sources?: Source[];
  /** Short positioning line used in the Sage lineup guide */
  lineupNote?: string;
  vendorHq: string;
  founded?: number;
  website: string;
  tagline: string;
  about: string;
  bestFor: string;
  companySize: string;
  segments: ("small" | "mid" | "enterprise")[];
  categories: CategorySlug[];
  primaryCategory: CategorySlug;
  markets: MarketCode[];
  frenchUi?: boolean;
  deployment: ("cloud" | "desktop" | "hosted")[];
  freeTrial: boolean;
  freeVersion: boolean;
  demo: boolean;
  pricingModel: "per_user" | "flat" | "tiered" | "base_plus_person" | "quote" | "resource";
  pricingStatus: "checked" | "quote" | "pending";
  plans: PricingPlan[];
  pricingSource?: string;
  pricingCheckedAt?: string;
  pricingNote?: string;
  /** Published per-person prices only apply up to this headcount; larger teams get a quote. */
  listPriceMaxSize?: number;
  scores: Record<CriterionKey, number>;
  scoreNotes: Partial<Record<CriterionKey, string>>;
  verdict: string;
  ourTake: string;
  pros: string[];
  cons: string[];
  whoFor: string[];
  whoSkip: string[];
  features: { name: string; detail: string }[];
  integrations: string[];
  usNotes?: string;
  caNotes?: string;
  implementation?: string;
  support?: string;
  security?: string;
  topics: Topic[];
  faqs: FAQ[];
  alternatives: string[];
  cta: { kind: CtaKind; label?: string };
  affiliate?: Partial<Record<MarketCode, AffiliateLink>>;
  /** Optional long-form deep dive (markdown) */
  reviewBody?: string;
  lastUpdated: string;
  testingMethod: "research" | "guided_demo" | "hands_on";
}

export interface Award {
  label: string;
  product: string;
  why: string;
  whoFor: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  group: CategoryGroup;
  icon: string;
  description: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  topPicks: { label: string; product: string }[];
  awards: Award[];
  pricingExplainer: string;
  buyersGuide: string;
  faqs: FAQ[];
  comparisons: string[];
  guides: string[];
  image?: ImageAsset;
  canada?: {
    intro: string;
    topPicks: { label: string; product: string }[];
    guide: string;
    faqs: FAQ[];
  };
  lastUpdated: string;
}

export interface Comparison {
  slug: string;
  a: string;
  b: string;
  title: string;
  dek: string;
  chooseA: string;
  chooseB: string;
  winners: Partial<Record<CriterionKey, "a" | "b" | "tie">>;
  body: string;
  faqs: FAQ[];
  lastUpdated: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export type GuideTopic = "sage" | "accounting" | "erp" | "payroll" | "tax" | "industry";

export interface Guide {
  slug: string;
  title: string;
  dek: string;
  category: CategorySlug;
  market: MarketCode | "ALL";
  image: ImageAsset;
  body: string;
  readMinutes: number;
  published: string;
  updated: string;
  related: string[];
  faqs: FAQ[];
  /** SEO <title> when it should differ from the H1 (keep under ~60 characters) */
  metaTitle?: string;
  /** SEO meta description when it should differ from the dek (~150–160 characters) */
  metaDescription?: string;
  /** Primary keyword first, then secondary keywords */
  keywords?: string[];
  topic?: GuideTopic;
  /** Timely topic: shown in the "Trending now" rail */
  trending?: boolean;
  keyTakeaways?: string[];
  /** Primary sources behind facts, dates and prices in the article */
  sources?: Source[];
  /** Slugs of other guides to cross-link at the end of the article */
  relatedGuides?: string[];
}
