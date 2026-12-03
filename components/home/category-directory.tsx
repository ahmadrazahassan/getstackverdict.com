import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight } from "@/components/icons";
import { CategoryIcon } from "@/components/site/category-icon";
import { getCategories, getCategoryProducts, productCount } from "@/lib/data";
import type { Category, CategoryGroup } from "@/lib/types";
import { CountryFlag } from "@/components/brand/country-flag";

const GROUP_LABEL: Record<CategoryGroup, string> = {
  finance: "Finance",
  operations: "Operations",
  people: "People",
  industry: "Industry",
};

const LOGOS = 5;

function DirectoryRow({ category }: { category: Category }) {
  const ranked = getCategoryProducts(category.slug);
  // Same order as the leaderboards: highest Verdict Score first. (Editorial "best for" picks live on each category page.)
  const top = ranked[0];
  const more = ranked.length - LOGOS;
  const base = `/${category.slug}`;
  const links = [
    { label: "Rankings", href: `${base}#leaderboard` },
    { label: "Pricing", href: `${base}#pricing` },
    { label: "Buyer's guide", href: `${base}#buyers-guide` },
    ...(category.canada ? [{ label: "Canada", href: `/ca/${category.slug}`, canada: true }] : []),
  ];

  return (
    <li className="group relative grid gap-x-8 gap-y-4 px-5 py-5 transition-colors hover:bg-surface-subtle md:grid-cols-[minmax(0,1fr)_320px] md:items-center md:px-6 xl:grid-cols-[minmax(0,1fr)_320px_396px]">
      {/* Category */}
      <div className="flex min-w-0 items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-blue-500">
          <CategoryIcon name={category.icon} size={24} />
        </span>
        <div className="min-w-0">
          <p className="font-ui text-[12px] leading-4 font-semibold tracking-[0.06em] text-ink-500 uppercase">{GROUP_LABEL[category.group]}</p>
          <h3 className="mt-1 font-display text-[19px] leading-6 font-semibold tracking-[-0.01em] text-ink-900">
            {/* Stretched link: the whole row opens the category; the quick links sit above it */}
            <Link href={base} className="after:absolute after:inset-0 group-hover:text-blue-500">
              {category.name}
            </Link>
          </h3>
          <p className="mt-1 hidden max-w-[56ch] font-ui text-[14px] leading-5 text-ink-600 sm:block">{category.description}</p>
        </div>
      </div>

      {/* Products reviewed */}
      <div className="min-w-0 pl-16 md:pl-0">
        <span className="flex -space-x-2">
          {ranked.slice(0, LOGOS).map((p) => (
            <ProductLogo key={p.slug} name={p.name} logo={p.logo} size="sm" className="h-9 w-9 ring-2 ring-white" />
          ))}
          {more > 0 ? (
            <span
              aria-hidden
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-subtle font-ui text-[12px] font-semibold text-ink-700 ring-2 ring-white tabular"
            >
              +{more}
            </span>
          ) : null}
        </span>
        <p className="mt-2 font-ui text-[13px] leading-5 text-ink-600 md:truncate">
          <span className="font-semibold text-ink-900">{ranked.length} products</span>
          {top ? <> · Highest rated: {top.name}</> : null}
        </p>
      </div>

      {/* Quick links */}
      <div className="hidden items-center gap-3 pl-16 sm:flex md:col-span-2 xl:col-span-1 xl:pl-0">
        <div className="flex flex-wrap gap-2">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="relative z-10 inline-flex h-8 items-center gap-1 rounded-sm border border-border-strong bg-white px-2.5 font-ui text-[13px] font-medium text-ink-700 transition-colors hover:border-blue-500 hover:text-blue-500"
            >
              {"canada" in l ? <CountryFlag code="CA" height={10} className="mr-0.5" /> : null}
              {l.label}
            </Link>
          ))}
        </div>
        {/* Arrows line up on the right edge of every row */}
        <ArrowRight size={18} className="ml-auto hidden shrink-0 text-ink-400 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-blue-500 xl:block" aria-hidden />
      </div>
    </li>
  );
}

/** Home "Browse by category": a directory of every category with its products and quick links into each section. */
export function CategoryDirectory() {
  const categories = getCategories();

  return (
    <section aria-labelledby="categories-h" className="container-site py-16 md:py-20">
      <div className="max-w-[720px]">
        <p className="eyebrow text-blue-500">Browse by category</p>
        <h2 id="categories-h" className="mt-3 font-display text-[30px] leading-9 font-semibold tracking-[-0.015em] text-ink-900 md:text-[36px] md:leading-[44px]">
          Software for every part of the business
        </h2>
        <p className="mt-3 font-body text-[17px] leading-7 text-ink-700">
          Each category has its own rankings, pricing comparison and buyer&apos;s guide, with a Canadian edition where the tax and payroll rules differ.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-xl border border-border bg-white">
        <div className="hidden grid-cols-[minmax(0,1fr)_320px_396px] gap-x-8 border-b border-border bg-surface-subtle px-6 py-3 font-ui text-[12px] font-semibold tracking-[0.06em] text-ink-500 uppercase xl:grid">
          <span>Category</span>
          <span>What we&apos;ve reviewed</span>
          <span>Go straight to</span>
        </div>
        <ul className="divide-y divide-border">
          {categories.map((c) => (
            <DirectoryRow key={c.slug} category={c} />
          ))}
        </ul>
        <div className="flex flex-col gap-3 border-t border-border bg-surface-subtle px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">
          <p className="font-ui text-[13px] leading-5 text-ink-600">
            <span className="font-semibold text-ink-900">
              {categories.length} categories, {productCount()} products reviewed.
            </span>{" "}
            Every category has rankings, a pricing comparison and a buyer&apos;s guide.
          </p>
          <Link href="/categories" className="group inline-flex shrink-0 items-center gap-1.5 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
            All categories <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
