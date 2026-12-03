"use client";

import { useMemo, useState } from "react";
import { CountryFlag } from "@/components/brand/country-flag";
import type { PublicReview } from "@/lib/reviews/public";
import { COMPANY_SIZES } from "@/lib/reviews/schema";
import { ReviewCard } from "./review-card";

type Sort = "recent" | "high" | "low";
const PAGE = 10;
const select = "h-9 rounded-md border border-border-strong bg-white px-2.5 font-ui text-[13px] text-ink-900 outline-none focus:border-blue-500";

/** Sort and filter controls for a product's approved reviews, like the big review sites. */
export function ReviewList({ reviews }: { reviews: PublicReview[] }) {
  const [sort, setSort] = useState<Sort>("recent");
  const [stars, setStars] = useState(0);
  const [country, setCountry] = useState<"" | "US" | "CA">("");
  const [size, setSize] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const countries = useMemo(() => new Set(reviews.map((r) => r.country).filter(Boolean)), [reviews]);
  const sizes = useMemo(() => COMPANY_SIZES.filter((s) => reviews.some((r) => r.companySize === s)), [reviews]);

  const list = useMemo(() => {
    const out = reviews.filter((r) => (!stars || Math.round(r.overall) === stars) && (!country || r.country === country) && (!size || r.companySize === size));
    const time = (r: PublicReview) => (r.date ? Date.parse(r.date) : 0);
    if (sort === "recent") out.sort((a, b) => time(b) - time(a));
    if (sort === "high") out.sort((a, b) => b.overall - a.overall || time(b) - time(a));
    if (sort === "low") out.sort((a, b) => a.overall - b.overall || time(b) - time(a));
    return out;
  }, [reviews, sort, stars, country, size]);

  const filtered = Boolean(stars || country || size);
  const reset = () => {
    setStars(0);
    setCountry("");
    setSize("");
    setLimit(PAGE);
  };
  const shown = list.slice(0, limit);

  return (
    <div className="space-y-4">
      {reviews.length > 1 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border border-border bg-white px-4 py-3">
          <label className="flex items-center gap-2 font-ui text-[13px] font-semibold text-ink-700">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={select}>
              <option value="recent">Most recent</option>
              <option value="high">Highest rated</option>
              <option value="low">Lowest rated</option>
            </select>
          </label>
          <label className="flex items-center gap-2 font-ui text-[13px] font-semibold text-ink-700">
            Rating
            <select
              value={stars}
              onChange={(e) => {
                setStars(Number(e.target.value));
                setLimit(PAGE);
              }}
              className={select}
            >
              <option value={0}>All ratings</option>
              {[5, 4, 3, 2, 1].map((s) => (
                <option key={s} value={s}>
                  {s} star{s === 1 ? "" : "s"}
                </option>
              ))}
            </select>
          </label>
          {sizes.length > 1 ? (
            <label className="flex items-center gap-2 font-ui text-[13px] font-semibold text-ink-700">
              Company size
              <select
                value={size}
                onChange={(e) => {
                  setSize(e.target.value);
                  setLimit(PAGE);
                }}
                className={select}
              >
                <option value="">All sizes</option>
                {sizes.map((s) => (
                  <option key={s} value={s}>
                    {s} employees
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {countries.size > 1 ? (
            <div role="group" aria-label="Country" className="flex items-center gap-1">
              {(["", "US", "CA"] as const).map((c) => (
                <button
                  key={c || "all"}
                  type="button"
                  aria-pressed={country === c}
                  onClick={() => {
                    setCountry(c);
                    setLimit(PAGE);
                  }}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 font-ui text-[13px] font-semibold transition-colors ${country === c ? "border-ink-900 bg-ink-900 text-white" : "border-border-strong bg-white text-ink-700 hover:bg-surface-subtle"}`}
                >
                  {c ? <CountryFlag code={c} height={10} /> : null}
                  {c === "" ? "All" : c === "US" ? "US" : "Canada"}
                </button>
              ))}
            </div>
          ) : null}
          <p className="ml-auto font-ui text-[13px] text-ink-600" aria-live="polite">
            {filtered ? `${list.length} of ${reviews.length} reviews` : `${reviews.length} reviews`}
            {filtered ? (
              <button type="button" onClick={reset} className="ml-2 font-semibold text-blue-500 hover:text-blue-600">
                Clear filters
              </button>
            ) : null}
          </p>
        </div>
      ) : null}

      {shown.map((r) => (
        <ReviewCard key={r.id} r={r} />
      ))}
      {!list.length ? (
        <p className="rounded-lg border border-dashed border-border-strong bg-white p-6 text-center font-ui text-[14px] text-ink-600">
          No reviews match these filters.{" "}
          <button type="button" onClick={reset} className="font-semibold text-blue-500 hover:text-blue-600">
            Clear filters
          </button>
        </p>
      ) : null}
      {list.length > limit ? (
        <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="w-full rounded-md border border-border bg-white px-4 py-3 text-center font-ui text-[14px] font-semibold text-blue-500 hover:bg-surface-subtle">
          Show more reviews ({list.length - limit} more)
        </button>
      ) : null}
    </div>
  );
}
