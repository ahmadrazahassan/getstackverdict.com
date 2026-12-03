"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowUpRight, Check } from "@/components/icons";
import { buttonClasses } from "@/components/ui/button";
import type { PriceFact, PriceGroup, PriceRow } from "@/lib/pricing-compare";
import { CountryFlag } from "@/components/brand/country-flag";
import { pricingHref } from "@/lib/pricing-href";

type Filter = "all" | "free" | "published" | "quote";
type Sort = "rank" | "price";

const FILTERS: {
  value: Filter;
  label: string;
  test: (r: PriceRow) => boolean;
}[] = [
  { value: "all", label: "All", test: () => true },
  {
    value: "free",
    label: "Free plan or trial",
    test: (r) => r.free || r.trial,
  },
  {
    value: "published",
    label: "Published prices",
    test: (r) => r.points.length > 0,
  },
  { value: "quote", label: "Quote-based", test: (r) => r.points.length === 0 },
];

/* Product · Starts at · Plans on the group scale · Try it · Links */
/* Wide: one column template on the group container; header and rows join it as subgrids so every row lines up. */
const COLS =
  "@3xl:grid @3xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)_minmax(0,1.9fr)_auto] @3xl:gap-x-6";
const SUB = "@3xl:col-span-4 @3xl:grid @3xl:grid-cols-subgrid @3xl:gap-x-6";
const ROW = `grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 ${SUB} @3xl:items-center`;

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; count?: number }[];
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex max-w-full overflow-x-auto rounded-md border border-border-strong bg-white p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          disabled={o.count === 0 && o.value !== value}
          onClick={() => onChange(o.value)}
          className={`flex h-8 shrink-0 items-center gap-1.5 rounded-[5px] px-3 font-ui text-[13px] font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${o.value === value ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-subtle hover:text-ink-900"}`}
        >
          {o.label}
          {o.count !== undefined ? (
            <span
              className={`tabular ${o.value === value ? "text-white/70" : "text-ink-400"}`}
            >
              {o.count}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

function Badge({
  tone,
  children,
}: {
  tone: "green" | "blue" | "neutral" | "outline";
  children: React.ReactNode;
}) {
  const cls = {
    green: "bg-green-50 text-green-800",
    blue: "bg-blue-50 text-blue-700",
    neutral: "bg-surface-subtle text-ink-700",
    outline: "border border-border-strong bg-white text-ink-600",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 font-ui text-[11px] leading-4 font-semibold whitespace-nowrap ${cls}`}
    >
      {children}
    </span>
  );
}

const pct = (v: number, max: number) =>
  `${Math.min(100, Math.max(0, (v / max) * 100))}%`;

function Scale({ g }: { g: PriceGroup }) {
  if (!g.ticks || !g.scaleMax) return null;
  return (
    <div>
      <span className="block">
        {g.scaleLabel}{" "}
        <span className="font-medium text-ink-500">({g.scaleCurrency})</span>
      </span>
      <div
        className="relative mt-1 h-3.5 font-medium text-ink-500 tabular"
        aria-hidden
      >
        {g.ticks.map((t, i) => (
          <span
            key={t.value}
            className={`absolute top-0 text-[11px] ${i === 0 ? "" : i === g.ticks!.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: pct(t.value, g.scaleMax!) }}
          >
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function PlanPlot({ r, g }: { r: PriceRow; g: PriceGroup }) {
  const max = g.scaleMax as number;
  const values = r.points.map((p) => p.value);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return (
    <div>
      <div
        className="relative h-6"
        role="img"
        aria-label={`${r.name} plans: ${r.points.map((p) => `${p.name} ${p.label}`).join("; ")}`}
      >
        {g.ticks?.map((t) => (
          <span
            key={t.value}
            aria-hidden
            className="absolute inset-y-0 w-px bg-[#EEF1F7]"
            style={{ left: pct(t.value, max) }}
          />
        ))}
        <span
          aria-hidden
          className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-border-strong"
        />
        <span
          aria-hidden
          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-[2px] bg-blue-200"
          style={{
            left: pct(lo, max),
            width: `calc(${pct(hi, max)} - ${pct(lo, max)})`,
          }}
        />
        {r.points.map((p) => {
          const at = p.value / max;
          const align =
            at < 0.3
              ? "left-0"
              : at > 0.7
                ? "right-0"
                : "left-1/2 -translate-x-1/2";
          return (
            <span
              key={p.name}
              className="group/dot absolute top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 p-1.5 hover:z-10"
              style={{ left: pct(p.value, max) }}
            >
              <span
                aria-hidden
                className={`block h-2.5 w-2.5 rounded-full border-2 border-blue-500 ring-2 ring-white ${p.entry ? "bg-blue-500" : "bg-white"}`}
              />
              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-full mb-0.5 hidden rounded-[4px] bg-ink-900 px-2 py-1 font-ui text-[11px] leading-4 font-medium whitespace-nowrap text-white shadow-sm group-hover/dot:block ${align}`}
              >
                {p.name} · {p.label}
              </span>
            </span>
          );
        })}
      </div>
      <p className="mt-1 font-ui text-[12px] leading-4 text-ink-500 tabular">
        {r.summary}
      </p>
    </div>
  );
}

function Estimate({ r }: { r: PriceRow }) {
  if (!r.estimate) {
    return (
      <div className="font-ui text-[12px] leading-5 text-ink-600">
        <p className="font-semibold text-ink-800">
          No reliable public estimate
        </p>
        <p>
          Request a quote, or see{" "}
          <Link
            href={pricingHref(r.slug)}
            className="font-semibold text-blue-500 hover:text-blue-600"
          >
            what drives the price
          </Link>
          .
        </p>
      </div>
    );
  }
  return (
    <div className="min-w-0 font-ui">
      <p className="text-[12px] leading-4 text-ink-500">
        <span className="font-semibold text-ink-700">Estimate</span> ·{" "}
        {r.estimate.label}
      </p>
      <p className="mt-0.5 text-[14px] leading-5 font-semibold text-ink-900">
        {r.estimate.value}
      </p>
      {r.estimate.source ? (
        <a
          href={r.estimate.source.url}
          target="_blank"
          rel="nofollow noopener"
          className="mt-0.5 block truncate text-[12px] leading-4 text-ink-500 underline decoration-border-strong underline-offset-2 hover:text-blue-500"
        >
          {r.estimate.source.label}
        </a>
      ) : null}
    </div>
  );
}

function Row({ r, g }: { r: PriceRow; g: PriceGroup }) {
  const onScale = g.scaleMax !== undefined && r.plotted;
  return (
    <li className={`${ROW} px-4 py-4 sm:px-5`}>
      {/* Product */}
      <div className="col-span-2 row-start-1 flex min-w-0 items-start gap-3 @3xl:col-span-1 @3xl:col-start-1">
        <ProductLogo name={r.name} logo={r.logo} size="sm" />
        <div className="min-w-0">
          <Link
            href={`/reviews/${r.slug}`}
            className="font-ui text-[15px] leading-5 font-semibold text-ink-900 [overflow-wrap:break-word] hover:text-blue-500"
          >
            {r.name}
          </Link>
          <p className="mt-0.5 font-ui text-[12px] leading-4 text-ink-500 tabular">
            Value score {r.valueScore}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1">
            {r.free ? (
              <Badge tone="green">
                <Check size={11} weight="bold" aria-hidden /> Free plan
              </Badge>
            ) : null}
            {r.trial ? <Badge tone="blue">Free trial</Badge> : null}
            {r.demo ? <Badge tone="neutral">Demo</Badge> : null}
            {r.tags.map((t) => (
              <Badge key={t} tone="outline">
                <CountryFlag code={/^(Canada|CAD)/.test(t) ? "CA" : "US"} height={9} />
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Starts at */}
      <div className="col-span-2 row-start-2 flex flex-wrap items-baseline gap-x-2 @3xl:col-span-1 @3xl:col-start-2 @3xl:row-start-1 @3xl:block">
        <p className="font-display text-[18px] leading-6 font-semibold text-ink-900 tabular">
          {r.start.main}
          {r.start.unit ? (
            <span className="font-ui text-[12px] font-medium text-ink-500">
              {r.start.unit}
            </span>
          ) : null}
        </p>
        {r.start.sub ? (
          <p className="font-ui text-[12px] leading-4 text-ink-500 @3xl:mt-0.5">
            {r.start.sub}
          </p>
        ) : null}
      </div>

      {/* Plans or estimate */}
      <div className="col-span-2 row-start-3 min-w-0 @3xl:col-span-1 @3xl:col-start-3 @3xl:row-start-1">
        {g.key === "quote" ? (
          <Estimate r={r} />
        ) : onScale ? (
          <PlanPlot r={r} g={g} />
        ) : (
          <div className="font-ui text-[12px] leading-5 text-ink-600">
            <p className="tabular">{r.summary}</p>
            {g.scaleMax !== undefined ? (
              <p className="text-ink-500">
                Priced in {r.currency}, so not placed on the {g.scaleCurrency}{" "}
                scale.
              </p>
            ) : null}
            {r.estimate ? (
              <p className="text-ink-500">
                Estimate, {r.estimate.label.toLowerCase()}:{" "}
                <span className="font-semibold text-ink-800">
                  {r.estimate.value}
                </span>
              </p>
            ) : null}
          </div>
        )}
      </div>

      {/* Links */}
      <div className="col-span-2 row-start-4 flex flex-row-reverse items-center justify-between gap-3 @3xl:col-span-1 @3xl:col-start-4 @3xl:row-start-1 @3xl:flex-col @3xl:items-end @3xl:justify-center @3xl:gap-1.5">
        <a
          href={r.cta.href}
          target="_blank"
          rel="sponsored noopener"
          className={buttonClasses("secondary", "sm", "whitespace-nowrap")}
          data-placement="compare_table"
        >
          <span>{r.cta.label}</span>
          <span className="btn-icon-trailing inline-flex">
            <ArrowUpRight size={14} weight="bold" aria-hidden />
          </span>
        </a>
        <Link
          href={pricingHref(r.slug)}
          className="font-ui text-[12px] font-semibold whitespace-nowrap text-blue-500 hover:text-blue-600"
        >
          Pricing details
        </Link>
      </div>
    </li>
  );
}

/**
 * Pricing comparison: key facts, then products grouped by how they charge. Each priced group puts every
 * published plan on one shared scale (cheapest paid plan filled); quote-only products show a sourced
 * third-party estimate. Filters and sorting run client-side over a pre-built, market-specific model.
 */
export function PricingCompareView({
  groups,
  facts,
  caption,
  controls = true,
  showFacts = true,
}: {
  groups: PriceGroup[];
  facts: PriceFact[];
  caption?: string;
  controls?: boolean;
  showFacts?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("rank");
  const all = groups.flatMap((g) => g.rows);
  const test = FILTERS.find((f) => f.value === filter)!.test;

  const visible = useMemo(
    () =>
      groups
        .map((g) => ({
          g,
          rows: g.rows
            .filter(test)
            .sort((a, b) =>
              sort === "price" && g.key !== "quote"
                ? a.sortValue - b.sortValue || a.rank - b.rank
                : a.rank - b.rank,
            ),
        }))
        .filter((x) => x.rows.length),
    [groups, test, sort],
  );

  return (
    <div className="@container space-y-6" aria-label={caption}>
      {showFacts && facts.length ? (
        <dl
          className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border ${facts.length >= 4 ? "@3xl:grid-cols-4" : "@3xl:grid-cols-3"}`}
        >
          {facts.map((f) => (
            <div key={f.label} className="bg-white px-4 py-3.5">
              <dt className="font-ui text-[12px] leading-4 font-medium text-ink-500">
                {f.label}
              </dt>
              <dd className="mt-1 font-display text-[20px] leading-6 font-semibold text-ink-900 tabular">
                {f.value}
              </dd>
              {f.detail ? (
                <dd className="mt-0.5 line-clamp-2 font-ui text-[12px] leading-4 text-ink-600">
                  {f.detail}
                </dd>
              ) : null}
            </div>
          ))}
        </dl>
      ) : null}

      {controls && all.length > 4 ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented
            label="Filter products"
            value={filter}
            onChange={setFilter}
            options={FILTERS.map((f) => ({
              value: f.value,
              label: f.label,
              count: all.filter(f.test).length,
            }))}
          />
          <div className="flex items-center gap-2">
            <span className="font-ui text-[13px] text-ink-600">Sort</span>
            <Segmented
              label="Sort products"
              value={sort}
              onChange={setSort}
              options={[
                { value: "rank", label: "Our ranking" },
                { value: "price", label: "Lowest price" },
              ]}
            />
          </div>
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border-strong p-6 text-center font-ui text-[14px] text-ink-600">
          No products match this filter.
        </p>
      ) : null}

      {visible.map(({ g, rows }) => (
        <section key={g.key} aria-labelledby={`pc-${g.key}`}>
          <h3
            id={`pc-${g.key}`}
            className="font-display text-[18px] leading-6 font-semibold text-ink-900"
          >
            {g.title}{" "}
            <span className="font-ui text-[13px] font-medium text-ink-500 tabular">
              · {rows.length}
            </span>
          </h3>
          <p className="mt-1 max-w-[72ch] font-ui text-[13px] leading-5 text-ink-600">
            {g.description}
          </p>
          {g.scaleMax !== undefined ? (
            <p className="mt-1 font-ui text-[12px] leading-4 text-ink-500 @3xl:hidden">
              Dots show each plan&rsquo;s {g.scaleLabel?.toLowerCase()} on a{" "}
              {g.ticks?.[0]?.label}–{g.ticks?.[g.ticks.length - 1]?.label}{" "}
              {g.scaleCurrency} scale; the filled dot is the cheapest paid plan.
            </p>
          ) : null}
          <div
            className={`mt-3 rounded-lg border border-border bg-white ${COLS}`}
          >
            <div
              className={`hidden ${SUB} @3xl:items-end rounded-t-lg border-b border-border bg-surface-subtle px-4 py-2.5 font-ui text-[12px] leading-4 font-semibold text-ink-700 sm:px-5`}
            >
              <span>Product</span>
              <span>Starts at</span>
              {g.key === "quote" ? (
                <span>Third-party estimate</span>
              ) : g.scaleMax !== undefined ? (
                <Scale g={g} />
              ) : (
                <span>Plans</span>
              )}
              <span className="sr-only">Links</span>
            </div>
            <ul className={`divide-y divide-border ${SUB}`}>
              {rows.map((r) => (
                <Row key={r.slug} r={r} g={g} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <p className="font-ui text-[12px] leading-5 text-ink-500">
        List prices before tax, from each vendor&rsquo;s own pricing page; the
        filled dot marks the cheapest paid plan. Estimates come from the third
        parties named and aren&rsquo;t vendor quotes. We never convert between
        USD and CAD, so prices in another currency are listed but kept off the
        scale.
      </p>
    </div>
  );
}
