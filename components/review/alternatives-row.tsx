import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { CRITERIA, overallScore } from "@/lib/scoring";
import type { MarketCode, Product } from "@/lib/types";
import { AffiliateCTA } from "./affiliate-cta";
import { PriceTag } from "./price-tag";

const shown = CRITERIA.filter((c) => ["ease_of_use", "value", "support", "functionality"].includes(c.key));

export function AlternativesRow({ main, alternatives, market }: { main: Product; alternatives: Product[]; market?: MarketCode }) {
  const all = [main, ...alternatives];
  return (
    <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      {all.map((p, i) => (
        <article key={p.slug} className={`flex w-[280px] shrink-0 snap-start flex-col rounded-lg border p-5 ${i === 0 ? "border-blue-200 bg-surface-subtle" : "border-border bg-white"}`}>
          <span className={`mb-3 inline-flex h-6 w-fit items-center rounded-xs px-2 font-ui text-[11px] font-semibold ${i === 0 ? "bg-blue-100 text-blue-700" : "bg-surface-subtle text-ink-600"}`}>
            {i === 0 ? "Reviewed product" : "Alternative"}
          </span>
          <div className="flex items-center gap-3">
            <ProductLogo name={p.name} logo={p.logo} size="sm" />
            <div className="min-w-0">
              <Link href={`/reviews/${p.slug}`} className="block truncate font-ui text-[15px] font-semibold text-ink-900 hover:text-blue-500">
                {p.name}
              </Link>
              <p className="font-ui text-[12px] text-ink-500 tabular">Verdict Score {overallScore(p)}/100</p>
            </div>
          </div>
          <p className="mt-4 mb-2 font-ui text-[13px] font-semibold text-ink-900">Ratings breakdown</p>
          <ul className="space-y-2">
            {shown.map((c) => (
              <li key={c.key} className="flex items-center gap-2">
                <span className="w-28 shrink-0 font-ui text-[12px] text-ink-600">{c.label.replace(" & depth", "")}</span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-xs bg-border">
                  <span className="absolute inset-y-0 left-0 rounded-xs bg-blue-500" style={{ width: `${p.scores[c.key]}%` }} />
                </span>
                <span className="w-6 text-right font-ui text-[12px] font-semibold tabular">{p.scores[c.key]}</span>
              </li>
            ))}
          </ul>
          <PriceTag product={p} className="mt-4" market={market} />
          <div className="mt-4 flex-1" />
          <AffiliateCTA product={p} placement="alternatives" size="sm" fullWidth variant={i === 0 ? "primary" : "secondary"} showCaption={false} />
        </article>
      ))}
    </div>
  );
}
