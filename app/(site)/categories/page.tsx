import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { CategoryIcon } from "@/components/site/category-icon";
import { PageBar } from "@/components/site/page-bar";
import { getCategories, getCategoryProducts, getPlannedCategories } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { CountryFlag } from "@/components/brand/country-flag";

export const metadata: Metadata = pageMetadata({
  title: "All Software Categories",
  description: "Browse every business software category we review for US and Canadian companies, with rankings, pricing and buyer's guides.",
  path: "/categories",
});

export default function CategoriesPage() {
  const cats = getCategories();
  const planned = getPlannedCategories();
  return (
    <>
      <PageBar crumbs={[{ label: "Categories" }]} showDisclosure={false} />
      <section className="border-b border-border bg-white">
        <div className="container-site py-12">
          <h1 className="font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">Software categories</h1>
          <p className="mt-3 max-w-[62ch] font-body text-[18px] leading-[30px] text-ink-700">Every category has its own rankings, value map, pricing comparison and buyer&apos;s guide, with Canadian editions where it matters.</p>
        </div>
      </section>
      <div className="container-site space-y-14 py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} className="group flex h-full flex-col rounded-lg border border-border bg-white p-6 transition-[border-color,box-shadow] hover:border-[#C9D6EE] hover:shadow-md">
                <CategoryIcon name={c.icon} size={32} className="text-ink-900 group-hover:text-blue-500" />
                <p className="mt-4 font-display text-[20px] font-semibold text-ink-900">{c.name}</p>
                <p className="mt-1.5 flex-1 font-ui text-[14px] leading-5 text-ink-600">{c.description}</p>
                <p className="mt-4 flex items-center justify-between border-t border-border pt-3 font-ui text-[13px] text-ink-600">
                  {getCategoryProducts(c.slug).length} products reviewed
                  <ArrowRight size={16} className="text-blue-500" aria-hidden />
                </p>
              </Link>
              {c.canada ? (
                <Link href={`/ca/${c.slug}`} className="mt-2 inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
                  <CountryFlag code="CA" height={10} /> Canada edition <ArrowRight size={13} aria-hidden />
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
        <section>
          <h2 className="font-display text-[24px] font-semibold text-ink-900">In research</h2>
          <p className="mt-2 font-body text-[16px] text-ink-600">Categories we&apos;re researching now. We publish rankings only after every product is scored.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {planned.map((p) => (
              <li key={p} className="inline-flex h-9 items-center rounded-sm border border-dashed border-border-strong px-3 font-ui text-[14px] text-ink-600">
                {p}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
