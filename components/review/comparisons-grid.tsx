import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight } from "@/components/icons";
import { MOBILE_EXTRA } from "@/components/home/mobile-extra";
import { getProduct } from "@/lib/data";
import { overallScore } from "@/lib/scoring";
import type { Comparison } from "@/lib/types";

/** `mobileLimit`: inside a MobileCollapse, items past this index are tucked away on phones. */
export function ComparisonsGrid({ items, mobileLimit }: { items: Comparison[]; mobileLimit?: number }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => {
        const a = getProduct(c.a);
        const b = getProduct(c.b);
        if (!a || !b) return null;
        return (
          <li key={c.slug} className={mobileLimit !== undefined && i >= mobileLimit ? MOBILE_EXTRA : undefined}>
            <Link
              href={`/compare/${c.slug}`}
              className="group flex h-full flex-col rounded-lg border border-border bg-white p-5 transition-[border-color,box-shadow] hover:border-[#C9D6EE] hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <ProductLogo name={a.name} logo={a.logo} size="sm" />
                <span className="font-ui text-[12px] font-semibold text-ink-400">VS</span>
                <ProductLogo name={b.name} logo={b.logo} size="sm" />
              </div>
              <p className="mt-4 font-display text-[18px] leading-6 font-semibold text-ink-900 group-hover:text-blue-500">{c.title}</p>
              <p className="mt-1.5 flex-1 font-ui text-[13px] leading-5 text-ink-600">{c.dek}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-ui text-[13px] text-ink-600 tabular">
                <span>
                  {overallScore(a)} vs {overallScore(b)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-500">
                  Compare <ArrowRight size={14} aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
