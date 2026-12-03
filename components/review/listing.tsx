"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Check, SlidersHorizontal } from "@/components/icons";
import { cn } from "@/lib/cn";
import { CountryFlag } from "@/components/brand/country-flag";

export interface ListingItem {
  slug: string;
  name: string;
  score: number;
  value: number;
  ease: number;
  freeTrial: boolean;
  freeVersion: boolean;
  canada: boolean;
  small: boolean;
  mid: boolean;
  quote: boolean;
}

type FilterKey = "freeTrial" | "freeVersion" | "canada" | "small" | "mid" | "published";
type SortKey = "score" | "value" | "ease" | "az";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "small", label: "Small business" },
  { key: "mid", label: "Mid-sized" },
  { key: "freeTrial", label: "Free trial" },
  { key: "freeVersion", label: "Free version" },
  { key: "canada", label: "Available in Canada" },
  { key: "published", label: "Published pricing" },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: "score", label: "Verdict Score" },
  { key: "value", label: "Value for money" },
  { key: "ease", label: "Ease of use" },
  { key: "az", label: "Name (A–Z)" },
];

export function Listing({ items, cards, hideCanadaFilter = false }: { items: ListingItem[]; cards: Record<string, ReactNode>; hideCanadaFilter?: boolean }) {
  const [active, setActive] = useState<FilterKey[]>([]);
  const [sort, setSort] = useState<SortKey>("score");
  const [visible, setVisible] = useState(8);

  const shown = useMemo(() => {
    const filtered = items.filter((i) =>
      active.every((f) => {
        if (f === "published") return !i.quote;
        return i[f];
      }),
    );
    const sorted = [...filtered].sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      return b[sort] - a[sort] || b.score - a.score;
    });
    return sorted;
  }, [items, active, sort]);

  const toggle = (k: FilterKey) => {
    setActive((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));
    setVisible(8);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-ui text-[14px] font-semibold text-ink-900">
            <SlidersHorizontal size={17} aria-hidden /> Filters
          </span>
          {FILTERS.filter((f) => !(hideCanadaFilter && f.key === "canada")).map((f) => {
            const on = active.includes(f.key);
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(f.key)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-sm border px-3 font-ui text-[13px] font-medium transition-colors",
                  on ? "border-blue-500 bg-blue-50 text-blue-600" : "border-border-strong bg-white text-ink-700 hover:border-ink-400",
                )}
              >
                {on ? <Check size={13} weight="bold" aria-hidden /> : null}
                {f.key === "canada" ? <CountryFlag code="CA" height={10} /> : null}
                {f.label}
              </button>
            );
          })}
          {active.length > 0 ? (
            <button type="button" onClick={() => setActive([])} className="h-8 px-2 font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
              Clear all
            </button>
          ) : null}
        </div>
        <label className="flex items-center gap-2">
          <span className="eyebrow text-ink-500">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-10 rounded-md border border-border-strong bg-white px-3 pr-8 font-ui text-[14px] font-medium text-ink-900 outline-none focus:border-blue-500"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 font-ui text-[13px] text-ink-500" aria-live="polite">
        Showing {Math.min(visible, shown.length)} of {shown.length} products
        {active.length ? " matching your filters" : ""}. Sorted by {SORTS.find((s) => s.key === sort)?.label}. No paid placements.
      </p>

      <div className="mt-4 space-y-4">
        {shown.slice(0, visible).map((i) => (
          <div key={i.slug}>{cards[i.slug]}</div>
        ))}
        {shown.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border-strong p-8 text-center">
            <p className="font-ui text-[15px] font-semibold text-ink-900">No products match all of those filters.</p>
            <button type="button" onClick={() => setActive([])} className="mt-2 font-ui text-[14px] font-semibold text-blue-500">
              Clear filters
            </button>
          </div>
        ) : null}
      </div>

      {shown.length > visible ? (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setVisible((v) => v + 8)} className="btn btn-secondary btn-md">
            <span>Show more products ({shown.length - visible} more)</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
