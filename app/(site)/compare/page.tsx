import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ComparisonsGrid } from "@/components/review/comparisons-grid";
import { PageBar } from "@/components/site/page-bar";
import { CompareView } from "@/components/templates/compare-view";
import { getCategories, getCategoryProducts, getComparisons, requireProducts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Compare Business Software Side by Side",
  description: "Compare up to four accounting, ERP, payroll and HR products side by side: scores, pricing in USD or CAD, and features.",
  path: "/compare",
});

async function CompareTool({ searchParams }: { searchParams: PageProps<"/compare">["searchParams"] }) {
  const sp = await searchParams;
  const raw = typeof sp.p === "string" ? sp.p : "";
  const items = requireProducts(raw.split(",").filter(Boolean)).slice(0, 4);
  if (items.length < 2) {
    return (
      <div className="rounded-xl border border-dashed border-border-strong bg-white p-8">
        <p className="font-display text-[20px] font-semibold text-ink-900">Pick two to four products to compare</p>
        <p className="mt-2 font-body text-[16px] text-ink-600">
          Tick <strong>Compare</strong> on any product card and use the tray at the bottom of the screen, or start from a popular pairing below.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {getCategories().map((c) => {
            const top = getCategoryProducts(c.slug).slice(0, 3);
            return (
              <Link key={c.slug} href={`/compare?p=${top.map((t) => t.slug).join(",")}`} className="btn btn-secondary btn-sm">
                <span>Top 3 in {c.shortName}</span>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }
  return <CompareView items={items} />;
}

export default function ComparePage(props: PageProps<"/compare">) {
  return (
    <>
      <PageBar crumbs={[{ label: "Compare" }]} />
      <section className="border-b border-border bg-white">
        <div className="container-site py-10">
          <h1 className="font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">Compare software side by side</h1>
          <p className="mt-3 max-w-[64ch] font-body text-[18px] leading-[30px] text-ink-700">Scores, prices and features for up to four products at once. Prices follow your market (USD or CAD).</p>
        </div>
      </section>
      <div className="container-site space-y-12 py-10">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-surface-subtle" />}>
          <CompareTool searchParams={props.searchParams} />
        </Suspense>
        <section>
          <h2 className="mb-5 font-display text-[28px] font-semibold text-ink-900">Popular comparisons</h2>
          <ComparisonsGrid items={getComparisons()} />
        </section>
      </div>
    </>
  );
}
