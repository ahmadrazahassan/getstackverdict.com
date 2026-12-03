import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight, Scales, SealCheck } from "@/components/icons";
import { PriceInline } from "@/components/review/price-tag";
import { MobileCollapse } from "@/components/home/mobile-collapse";
import { MOBILE_EXTRA } from "@/components/home/mobile-extra";
import { CategoryIcon } from "@/components/site/category-icon";
import { cn } from "@/lib/cn";
import { getCategories, getCategoryProducts, products } from "@/lib/data";
import { formatMonth } from "@/lib/format";
import { overallScore } from "@/lib/scoring";
import { site } from "@/lib/site";
import type { Category, Product } from "@/lib/types";

const PER_BOARD = 5;
const MOBILE_BOARDS = 2;
const MOBILE_PRODUCTS = 8;

function shortBestFor(p: Product) {
  return p.bestFor.split(" that ")[0].split(" who ")[0].split(" with ")[0];
}

function BoardRow({ product, rank, label }: { product: Product; rank: number; label?: string }) {
  const score = overallScore(product);
  const top = rank === 1;
  return (
    <li>
      <Link
        href={`/reviews/${product.slug}`}
        className={cn("group grid grid-cols-[14px_36px_minmax(0,1fr)] items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-subtle", top && "bg-blue-50/50")}
      >
        <span className={cn("font-display text-[15px] font-semibold tabular", top ? "text-ink-900" : "text-ink-400")}>{rank}</span>
        <ProductLogo name={product.name} logo={product.logo} size="sm" className="h-9 w-9" />
        {/* Two lines: name + score, then best-for + price */}
        <span className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5">
          <span className="truncate font-ui text-[15px] leading-5 font-semibold text-ink-900 group-hover:text-blue-500">{product.name}</span>
          <span className="flex items-center justify-end gap-2">
            <span className="relative hidden h-1.5 w-10 overflow-hidden rounded-xs bg-border sm:block" aria-hidden>
              <span className="score-fill absolute inset-y-0 left-0 rounded-xs bg-gradient-to-r from-blue-200 to-blue-500" style={{ width: `${score}%` }} />
            </span>
            <span className="font-display text-[16px] leading-5 font-semibold text-ink-900 tabular" aria-label={`${site.scoreName} ${score} out of 100`}>
              {score}
            </span>
          </span>
          {label ? (
            <span className="flex min-w-0 items-center gap-1 font-ui text-[12px] leading-4 font-semibold text-green-700">
              {top ? <SealCheck size={13} weight="fill" className="shrink-0" aria-hidden /> : null}
              <span className="truncate">{label}</span>
            </span>
          ) : (
            <span className="truncate font-ui text-[12px] leading-4 text-ink-500">{shortBestFor(product)}</span>
          )}
          <PriceInline product={product} className="text-right whitespace-nowrap" />
        </span>
      </Link>
    </li>
  );
}

function CategoryBoard({ category, className }: { category: Category; className?: string }) {
  const ranked = getCategoryProducts(category.slug);
  const top = ranked.slice(0, PER_BOARD);
  const labels = new Map(category.topPicks.map((t) => [t.product, t.label]));
  const compareHref = `/compare?p=${top
    .slice(0, 3)
    .map((p) => p.slug)
    .join(",")}`;

  return (
    <article className={cn("flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-[0_1px_2px_rgba(29,29,31,0.04)] transition-shadow hover:shadow-md", className)}>
      <header className="flex items-start justify-between gap-4 border-b border-border px-5 pt-5 pb-4">
        <div className="flex min-w-0 items-start gap-3">
          <CategoryIcon name={category.icon} size={26} className="mt-0.5 shrink-0 text-blue-500" />
          <div className="min-w-0">
            <h3 className="font-display text-[19px] leading-6 font-semibold tracking-[-0.01em] text-ink-900">
              <Link href={`/${category.slug}`} className="hover:text-blue-500">
                {category.name}
              </Link>
            </h3>
            <p className="mt-0.5 font-ui text-[13px] text-ink-500">
              Top {top.length} of {ranked.length} reviewed
            </p>
          </div>
        </div>
        <span className="mt-1 shrink-0 font-ui text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Score</span>
      </header>
      <ol aria-label={`Top ${category.name.toLowerCase()}`} className="divide-y divide-border">
        {top.map((p, i) => (
          <BoardRow key={p.slug} product={p} rank={i + 1} label={labels.get(p.slug)} />
        ))}
      </ol>
      <footer className="mt-auto flex items-center justify-between gap-3 border-t border-border bg-surface-subtle/60 px-5 py-3">
        <Link href={compareHref} className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-ink-800 hover:text-blue-500">
          <Scales size={16} aria-hidden /> Compare top 3
        </Link>
        <Link href={`/${category.slug}`} className="inline-flex items-center gap-1 font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
          Full rankings <ArrowRight size={13} aria-hidden />
        </Link>
      </footer>
    </article>
  );
}

/** Home "This month's top picks": every category's top five at once, plus an index of every product reviewed. */
export function TopPicksBoard({ updated }: { updated: string }) {
  const categories = getCategories();
  const all = [...products].sort((a, b) => overallScore(b) - overallScore(a) || a.name.localeCompare(b.name));
  const onBoard = new Set(
    categories.flatMap((c) =>
      getCategoryProducts(c.slug)
        .slice(0, PER_BOARD)
        .map((p) => p.slug),
    ),
  ).size;
  // Fill the last row of the hairline grid at every breakpoint (1, 2, 3 and 5 columns) so no grey gap shows.
  const gap = (cols: number) => (cols - (all.length % cols)) % cols;
  const fillers = Array.from({ length: Math.max(gap(1), gap(2), gap(3), gap(5)) }, (_, i) =>
    cn(i < gap(1) ? "block" : "hidden", i < gap(2) ? "sm:block" : "sm:hidden", i < gap(3) ? "lg:block" : "lg:hidden", i < gap(5) ? "xl:block" : "xl:hidden"),
  );

  return (
    <section id="top-picks" aria-labelledby="top-picks-h" className="scroll-mt-20 border-y border-border bg-surface-subtle py-16 md:py-20">
      <div className="container-site">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <p className="eyebrow text-blue-500">This month&apos;s top picks · Updated {formatMonth(updated)}</p>
            <h2 id="top-picks-h" className="mt-3 font-display text-[30px] leading-9 font-semibold tracking-[-0.015em] text-ink-900 md:text-[36px] md:leading-[44px]">
              Top-rated software, category by category
            </h2>
            <p className="mt-3 font-body text-[17px] leading-7 text-ink-700">
              The highest-scoring products in every category we cover, ranked by {site.scoreName}, with starting prices in your currency. Click any product for the full review.
            </p>
          </div>
          <dl className="grid shrink-0 grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border border-border bg-white">
            {[
              { k: "Top picks", v: onBoard },
              { k: "Categories", v: categories.length },
              { k: "Products reviewed", v: products.length },
            ].map((s) => (
              <div key={s.k} className="px-5 py-3 text-center">
                <dt className="font-ui text-[12px] text-ink-500">{s.k}</dt>
                <dd className="font-display text-[22px] leading-7 font-semibold text-ink-900 tabular">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <MobileCollapse more={`Show all ${categories.length} category leaderboards`} className="mt-10">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((c, i) => (
              <CategoryBoard key={c.slug} category={c} className={i >= MOBILE_BOARDS ? MOBILE_EXTRA : undefined} />
            ))}
          </div>
        </MobileCollapse>

        {/* Every product, at a glance */}
        <MobileCollapse more={`Show all ${all.length} products`} className="mt-12">
          <div className="rounded-xl border border-border bg-white">
            <div className="flex flex-col gap-2 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-display text-[19px] font-semibold text-ink-900">All {all.length} products we&apos;ve reviewed</h3>
              <p className="font-ui text-[13px] text-ink-500">Sorted by {site.scoreName}</p>
            </div>
            <ul className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {all.map((p, i) => (
                <li key={p.slug} className={cn("bg-white", i >= MOBILE_PRODUCTS && MOBILE_EXTRA)}>
                  <Link href={`/reviews/${p.slug}`} className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-subtle">
                    <ProductLogo name={p.name} logo={p.logo} size="sm" className="h-9 w-9" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-ui text-[14px] font-semibold text-ink-900 group-hover:text-blue-500">{p.name}</span>
                      <span className="block truncate font-ui text-[12px] text-ink-500">{p.vendor}</span>
                    </span>
                    <span className="font-display text-[15px] font-semibold text-ink-900 tabular">{overallScore(p)}</span>
                  </Link>
                </li>
              ))}
              {fillers.map((cls, i) => (
                <li key={`filler-${i}`} className={cn("bg-white", cls)} aria-hidden={i > 0 ? true : undefined}>
                  {i === 0 ? (
                    <Link
                      href="/compare"
                      className="group flex h-full items-center justify-between gap-3 px-4 py-3 font-ui text-[14px] font-semibold text-blue-500 transition-colors hover:bg-surface-subtle"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Scales size={18} aria-hidden /> Compare any products
                      </span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </MobileCollapse>
      </div>
    </section>
  );
}
