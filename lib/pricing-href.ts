/**
 * Products whose pricing lives in a dedicated, in-depth guide. Their /reviews/[slug]/pricing URL
 * permanently redirects there (next.config.ts), so the two pages don't compete for the same search.
 */
export const PRICING_GUIDES: Record<string, string> = {
  "sage-intacct": "/guides/sage-intacct-pricing",
  "sage-50": "/guides/sage-50-pricing",
};

/** Where a product's "Pricing" links should point. */
export function pricingHref(slug: string): string {
  return PRICING_GUIDES[slug] ?? `/reviews/${slug}/pricing`;
}
