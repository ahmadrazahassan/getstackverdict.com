import Link from "next/link";
import { ArrowRight, Scales, ShieldCheck, Tag } from "@/components/icons";
import { CategoryIcon } from "@/components/site/category-icon";
import { SearchPalette } from "@/components/site/search-palette";
import { getCategories, products, searchIndex } from "@/lib/data";
import { formatMonth } from "@/lib/format";
import { CountryFlag, MarketFlags } from "@/components/brand/country-flag";

const PRICES_CHECKED = "2026-11-28";

/**
 * Search-first hero in the style of B2B software review sites (G2, Capterra, Software Advice):
 * one clear headline, a large search box, popular categories and a short trust strip.
 * Flat brand colours only: no grids, glows or gradients.
 */
export function Hero() {
  const categories = getCategories();

  const trust = [
    {
      icon: <ShieldCheck size={22} aria-hidden />,
      title: "Rankings are never for sale",
      text: "Vendors can't pay for a better score",
    },
    {
      icon: <Tag size={22} aria-hidden />,
      title: "Real prices, dated",
      text: `USD and CAD, checked ${formatMonth(PRICES_CHECKED)}`,
    },
    {
      icon: <Scales size={22} aria-hidden />,
      title: "One transparent method",
      text: "Nine criteria, the same weights for all",
    },
    {
      icon: <MarketFlags markets={["US", "CA"]} height={10} className="mt-1 flex-col items-start gap-1" />,
      title: "Built for the US and Canada",
      text: "GST/HST, CRA and IRS context",
    },
  ];

  return (
    <section className="border-b border-border bg-surface-subtle">
      <div className="container-site pt-14 pb-10 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-[860px] text-center">
          <p className="eyebrow flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-blue-500">
            <span>Independent software reviews for</span>
            <span className="inline-flex items-center gap-1.5">
              <CountryFlag code="US" height={12} /> US
            </span>
            <span>&amp;</span>
            <span className="inline-flex items-center gap-1.5">
              <CountryFlag code="CA" height={12} /> Canadian
            </span>
            <span>businesses</span>
          </p>
          <h1 className="mt-4 font-display text-[38px] leading-[44px] font-bold tracking-[-0.03em] text-ink-900 sm:text-[48px] sm:leading-[54px] md:text-[58px] md:leading-[64px]">
            Finance, payroll and HR software for growing companies
          </h1>
          <p className="mx-auto mt-5 max-w-[680px] font-body text-[18px] leading-[30px] text-ink-700 md:text-[19px]">
            Independent reviews of {products.length} accounting, ERP, payroll and HR systems, with transparent scores, dated prices and honest verdicts for the owners, controllers and CFOs who choose
            them.
          </p>

          <div className="mx-auto mt-8 max-w-[680px] text-left">
            <SearchPalette index={searchIndex()} variant="hero" />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 font-ui text-[13px] font-medium text-ink-500">Popular:</span>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-border-strong bg-white px-3 font-ui text-[13px] font-medium text-ink-800 transition-colors hover:border-blue-500 hover:text-blue-500"
              >
                <CategoryIcon name={c.icon} size={16} className="text-blue-500" />
                {c.shortName}
              </Link>
            ))}
          </div>

          {/* Two starting points: the mid-market finance path, and the guided shortlist */}
          <div className="mx-auto mt-7 grid max-w-[680px] gap-3 text-left sm:grid-cols-2">
            {[
              {
                href: "/erp-software",
                kicker: "Outgrowing QuickBooks or spreadsheets?",
                label: "Compare mid-market financials",
              },
              {
                href: "/shortlist",
                kicker: "Not sure what you need?",
                label: "Get a free shortlist",
              },
            ].map((p) => (
              <Link key={p.href} href={p.href} className="group flex items-center justify-between gap-3 rounded-md border border-border bg-white px-4 py-3 transition-colors hover:border-blue-500">
                <span>
                  <span className="block font-ui text-[13px] text-ink-600">{p.kicker}</span>
                  <span className="block font-ui text-[15px] font-semibold text-ink-900 group-hover:text-blue-500">{p.label}</span>
                </span>
                <ArrowRight size={16} className="shrink-0 text-blue-500 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-12 grid max-w-[1080px] gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t.title} className="flex items-start gap-3 bg-white px-5 py-4">
              <span className="mt-0.5 shrink-0 text-blue-500">{t.icon}</span>
              <span>
                <span className="block font-ui text-[14px] font-semibold text-ink-900">{t.title}</span>
                <span className="mt-0.5 block font-ui text-[13px] leading-5 text-ink-600">{t.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
