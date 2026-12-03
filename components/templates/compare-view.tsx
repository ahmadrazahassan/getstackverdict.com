import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { Check, Minus } from "@/components/icons";
import { AffiliateCTA } from "@/components/review/affiliate-cta";
import { CriteriaCompare } from "@/components/review/criteria-bars";
import { PriceTag } from "@/components/review/price-tag";
import { ScoreBar } from "@/components/review/score";
import { CRITERIA, overallScore } from "@/lib/scoring";
import type { Product } from "@/lib/types";
import { MarketFlags } from "@/components/brand/country-flag";

function Yes({ ok }: { ok: boolean }) {
  return ok ? <Check size={17} weight="bold" className="text-green-700" aria-label="Yes" /> : <Minus size={17} className="text-ink-400" aria-label="No" />;
}

/** Side-by-side comparison of 2–4 products. */
export function CompareView({ items }: { items: Product[] }) {
  const cols = `minmax(160px,220px) repeat(${items.length}, minmax(180px,1fr))`;
  const rows: { label: string; render: (p: Product) => React.ReactNode }[] = [
    { label: "Best for", render: (p) => <span className="font-ui text-[14px] text-ink-700">{p.bestFor}</span> },
    { label: "Starting price", render: (p) => <PriceTag product={p} /> },
    { label: "Company size", render: (p) => <span className="font-ui text-[14px] text-ink-700">{p.companySize}</span> },
    {
      label: "Markets",
      render: (p) => (
        <span className="inline-flex items-center gap-2 font-ui text-[14px] text-ink-700">
          <MarketFlags markets={p.markets} height={11} />
          {p.markets.length === 2 ? "US & Canada" : p.markets[0] === "CA" ? "Canada" : "US only"}
        </span>
      ),
    },
    { label: "Free trial", render: (p) => <Yes ok={p.freeTrial} /> },
    { label: "Free version", render: (p) => <Yes ok={p.freeVersion} /> },
    { label: "Demo", render: (p) => <Yes ok={p.demo} /> },
    { label: "French interface", render: (p) => <Yes ok={Boolean(p.frenchUi)} /> },
    ...CRITERIA.map((c) => ({ label: c.label, render: (p: Product) => <span className="font-display text-[16px] font-semibold text-ink-900 tabular">{p.scores[c.key]}</span> })),
  ];

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto rounded-lg border border-border bg-white">
        <div className="min-w-[640px]">
          <div className="sticky top-0 grid border-b border-border bg-surface-subtle" style={{ gridTemplateColumns: cols }}>
            <div className="p-4 font-ui text-[13px] font-semibold text-ink-600">Product</div>
            {items.map((p) => (
              <div key={p.slug} className="border-l border-border p-4">
                <div className="flex items-center gap-3">
                  <ProductLogo name={p.name} logo={p.logo} size="sm" />
                  <Link href={`/reviews/${p.slug}`} className="font-display text-[16px] leading-5 font-semibold text-ink-900 hover:text-blue-500">
                    {p.name}
                  </Link>
                </div>
                <ScoreBar score={overallScore(p)} size="sm" className="mt-3" />
                <AffiliateCTA product={p} placement="compare_table" size="sm" fullWidth className="mt-3" showCaption={false} />
              </div>
            ))}
          </div>
          {rows.map((r) => (
            <div key={r.label} className="grid border-b border-border last:border-b-0" style={{ gridTemplateColumns: cols }}>
              <div className="p-4 font-ui text-[14px] font-semibold text-ink-900">{r.label}</div>
              {items.map((p) => (
                <div key={p.slug} className="border-l border-border p-4">
                  {r.render(p)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <CriteriaCompare products={items} />
    </div>
  );
}
