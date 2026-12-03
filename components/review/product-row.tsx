import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { overallScore } from "@/lib/scoring";
import type { MarketCode, Product } from "@/lib/types";
import { AffiliateCTA } from "./affiliate-cta";
import { PriceTag } from "./price-tag";
import { ScoreBar } from "./score";

/** Compact "at a glance" row used in top-picks lists. */
export function ProductRow({ product, label, index, market }: { product: Product; label: string; index?: number; market?: MarketCode }) {
  return (
    <li className="grid items-center gap-4 border-b border-border px-4 py-4 last:border-b-0 sm:px-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_150px_150px]">
      <div className="flex items-center gap-3">
        {index !== undefined ? <span className="w-5 font-display text-[15px] font-semibold text-ink-400 tabular">{index + 1}</span> : null}
        <ProductLogo name={product.name} logo={product.logo} size="sm" />
        <div className="min-w-0">
          <p className="eyebrow text-green-700">{label}</p>
          <Link href={`/reviews/${product.slug}`} className="font-display text-[17px] font-semibold text-ink-900 hover:text-blue-500">
            {product.name}
          </Link>
        </div>
      </div>
      <ScoreBar score={overallScore(product)} size="sm" />
      <PriceTag product={product} market={market} />
      <AffiliateCTA product={product} placement="top_picks" size="sm" showCaption={false} className="md:items-end" />
    </li>
  );
}
