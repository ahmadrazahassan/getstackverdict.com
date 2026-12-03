import type { MetadataRoute } from "next";
import { getCategories, getComparisons, getGuides, products } from "@/lib/data";
import { LEGAL_UPDATED } from "@/lib/data/legal";
import { PRICING_GUIDES } from "@/lib/pricing-href";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  // Latest content date across guides, so the homepage and hubs report a real change date
  const latest = getGuides().reduce((d, g) => (g.updated > d ? g.updated : d), "2026-11-28");
  // Last real edit of each static page
  const staticPages: [string, string, number][] = [
    ["", latest, 1],
    ["/sage", "2026-11-28", 0.9],
    ["/guides", latest, 0.7],
    ["/categories", "2026-11-28", 0.6],
    ["/compare", "2026-11-28", 0.6],
    ["/shortlist", "2026-11-28", 0.5],
    ["/write-a-review", "2026-11-30", 0.4],
    ["/methodology", "2026-11-30", 0.5],
    ["/how-we-make-money", "2026-12-01", 0.5],
    ["/editorial-policy", "2026-11-28", 0.4],
    ["/review-guidelines", "2026-11-30", 0.4],
    ["/about", "2026-12-01", 0.5],
    ["/contact", "2026-12-01", 0.4],
    ["/for-vendors", "2026-12-01", 0.3],
    ...["/privacy", "/terms", "/cookies", "/accessibility", "/do-not-sell-or-share"].map((p): [string, string, number] => [p, LEGAL_UPDATED, 0.2]),
  ];
  return [
    ...staticPages.map(([p, lastModified, priority]) => ({ url: u(p || "/"), lastModified, changeFrequency: "weekly" as const, priority })),
    ...getCategories().flatMap((c) => [
      {
        url: u(`/${c.slug}`),
        lastModified: c.lastUpdated,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        alternates: c.canada ? { languages: { "en-US": u(`/${c.slug}`), "en-CA": u(`/ca/${c.slug}`) } } : undefined,
      },
      ...(c.canada ? [{ url: u(`/ca/${c.slug}`), lastModified: c.lastUpdated, changeFrequency: "weekly" as const, priority: 0.8 }] : []),
    ]),
    ...products.flatMap((p) => [
      { url: u(`/reviews/${p.slug}`), lastModified: p.lastUpdated, changeFrequency: "monthly" as const, priority: 0.8 },
      // Pricing for some products lives in a guide; their /pricing URL redirects there
      ...(PRICING_GUIDES[p.slug] ? [] : [{ url: u(`/reviews/${p.slug}/pricing`), lastModified: p.pricingCheckedAt ?? p.lastUpdated, changeFrequency: "monthly" as const, priority: 0.7 }]),
      { url: u(`/reviews/${p.slug}/alternatives`), lastModified: p.lastUpdated, changeFrequency: "monthly" as const, priority: 0.6 },
    ]),
    ...getComparisons().map((c) => ({ url: u(`/compare/${c.slug}`), lastModified: c.lastUpdated, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getGuides().map((g) => ({ url: u(`/guides/${g.slug}`), lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
