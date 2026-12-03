"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { saveShortlist } from "@/app/actions";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle } from "@/components/icons";
import { cn } from "@/lib/cn";
import { readMarketCookie } from "@/lib/market-shared";
import { MarketFlags } from "@/components/brand/country-flag";

export interface WizardProduct {
  slug: string;
  name: string;
  categories: string[];
  segments: string[];
  markets: string[];
  frenchUi: boolean;
  score: number;
  scores: Record<string, number>;
  quote: boolean;
  cheapestUsd: number | null;
  freeVersion: boolean;
  bestFor: string;
  ctaLabel: string;
}

interface Answers {
  category: string;
  size: string;
  location: "US" | "CA" | "BOTH" | "";
  french: "yes" | "no" | "";
  priorities: string[];
  budget: string;
}

const SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];
const PRIORITIES = [
  { key: "ease_of_use", label: "Easy for non-accountants" },
  { key: "value", label: "Lowest total cost" },
  { key: "functionality", label: "Deep features" },
  { key: "integrations", label: "Lots of integrations" },
  { key: "implementation", label: "Fast to set up" },
  { key: "scalability", label: "Room to grow (multi-entity)" },
];
const BUDGETS = ["Under $50/month", "$50–$200/month", "$200–$1,000/month", "$1,000+/month or quote-based is fine"];

/** Radio-style option card (rounded-full is allowed here: it's a radio indicator). */
function Option({ selected, onClick, children, sub }: { selected: boolean; onClick: () => void; children: React.ReactNode; sub?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors",
        selected ? "border-blue-500 bg-blue-50 shadow-[0_0_0_1px_#0A65FC]" : "border-border-strong bg-white hover:border-ink-400",
      )}
    >
      <span className={cn("mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", selected ? "border-blue-500 bg-blue-500 text-white" : "border-ink-300")}>
        {selected ? <Check size={11} weight="bold" aria-hidden /> : null}
      </span>
      <span>
        <span className="block font-ui text-[15px] font-semibold text-ink-900">{children}</span>
        {sub ? <span className="mt-0.5 block font-ui text-[13px] text-ink-600">{sub}</span> : null}
      </span>
    </button>
  );
}

export function ShortlistWizard({ products, categories }: { products: WizardProduct[]; categories: { slug: string; name: string; description: string }[] }) {
  const params = useSearchParams();
  const initialCat = params.get("category") ?? "";
  const [step, setStep] = useState(initialCat ? 1 : 0);
  const [a, setA] = useState<Answers>({ category: initialCat, size: "", location: "", french: "", priorities: [], budget: "" });
  const saved = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!a.location) setA((s) => ({ ...s, location: readMarketCookie() === "CA" ? "CA" : "" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const total = 5;
  const done = step >= total;

  const results = useMemo(() => {
    if (!done) return [];
    const sizeIdx = SIZES.indexOf(a.size);
    const budgetIdx = BUDGETS.indexOf(a.budget);
    return products
      .filter((p) => p.categories.includes(a.category))
      .filter((p) => (a.location === "BOTH" ? p.markets.includes("US") && p.markets.includes("CA") : a.location ? p.markets.includes(a.location) : true))
      .map((p) => {
        let s = p.score;
        const reasons: string[] = [];
        a.priorities.forEach((k) => {
          s += (p.scores[k] - 75) * 0.4;
          if (p.scores[k] >= 85) reasons.push(`Strong on ${PRIORITIES.find((x) => x.key === k)?.label.toLowerCase()} (${p.scores[k]}/100)`);
        });
        const small = p.segments.includes("small");
        const mid = p.segments.includes("mid") || p.segments.includes("enterprise");
        if (sizeIdx <= 1 && small) {
          s += 6;
          reasons.push("Built for businesses your size");
        } else if (sizeIdx <= 1 && !small) s -= 10;
        if (sizeIdx >= 3 && mid) {
          s += 6;
          reasons.push("Scales to mid-sized organizations");
        } else if (sizeIdx >= 3 && !mid) s -= 10;
        if (sizeIdx === 2 && (small || mid)) s += 2;
        if (budgetIdx === 0) {
          if (p.quote) s -= 14;
          if (p.freeVersion || (p.cheapestUsd !== null && p.cheapestUsd <= 50)) {
            s += 6;
            reasons.push("Fits a sub-$50/month budget");
          }
        }
        if (budgetIdx === 3 && p.quote) s += 3;
        if ((a.location === "CA" || a.location === "BOTH") && a.french === "yes") {
          if (p.frenchUi) {
            s += 6;
            reasons.push("French-language interface available");
          } else s -= 6;
        }
        if (a.location === "BOTH") reasons.push("Sold in both the US and Canada");
        else if (a.location === "CA") reasons.push("Available to Canadian businesses");
        return { p, s, reasons: reasons.slice(0, 3) };
      })
      .sort((x, y) => y.s - x.s)
      .slice(0, 3);
  }, [done, a, products]);

  useEffect(() => {
    if (done && results.length && !saved.current) {
      saved.current = true;
      void saveShortlist({
        answers: { category: a.category, size: a.size, location: a.location, french: a.french, priorities: a.priorities, budget: a.budget },
        recommended: results.map((r) => r.p.slug),
        market: a.location === "CA" ? "CA" : "US",
      });
    }
  }, [done, results, a]);

  const canNext =
    (step === 0 && a.category) || (step === 1 && a.size) || (step === 2 && a.location && (a.location === "US" || a.french)) || (step === 3 && a.priorities.length > 0) || (step === 4 && a.budget);

  if (done) {
    const compareHref = `/compare?p=${results.map((r) => r.p.slug).join(",")}`;
    return (
      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle size={28} className="shrink-0 text-green-700" aria-hidden />
          <div>
            <h2 ref={headingRef} tabIndex={-1} className="font-display text-[28px] leading-9 font-semibold text-ink-900 outline-none">
              Your shortlist
            </h2>
            <p className="mt-1 font-body text-[16px] text-ink-600">Ranked by our Verdict Score, adjusted for your answers. No vendor paid to appear here.</p>
          </div>
        </div>
        {results.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border-strong p-6 font-ui text-[15px] text-ink-700">
            No products in this category match every requirement yet. Try choosing a single country or relaxing the French-language requirement.
          </div>
        ) : (
          <ol className="space-y-4">
            {results.map(({ p, reasons }, i) => (
              <li key={p.slug} className="rounded-lg border border-border bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-green-700">Match #{i + 1}</p>
                    <p className="mt-1 font-display text-[22px] font-semibold text-ink-900">{p.name}</p>
                    <p className="mt-1 font-ui text-[14px] text-ink-600">{p.bestFor}</p>
                  </div>
                  <p className="font-display text-[22px] font-semibold text-ink-900 tabular">
                    {p.score}
                    <span className="font-ui text-[12px] font-medium text-ink-500">/100</span>
                  </p>
                </div>
                {reasons.length ? (
                  <ul className="mt-4 space-y-1.5">
                    {reasons.map((r) => (
                      <li key={r} className="flex gap-2 font-ui text-[14px] text-ink-700">
                        <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {r}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`/go/${p.slug}?p=shortlist`} target="_blank" rel="sponsored noopener" className="btn btn-primary btn-md">
                    <span>{p.ctaLabel}</span>
                    <span className="btn-icon-trailing inline-flex">
                      <ArrowUpRight size={16} weight="bold" aria-hidden />
                    </span>
                  </a>
                  <Link href={`/reviews/${p.slug}`} className="btn btn-secondary btn-md">
                    <span>Read the review</span>
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        )}
        <div className="flex flex-wrap gap-3">
          {results.length >= 2 ? (
            <Link href={compareHref} className="btn btn-blue btn-lg">
              <span>Compare these side by side</span>
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => {
              saved.current = false;
              setA({ category: "", size: "", location: "", french: "", priorities: [], budget: "" });
              setStep(0);
            }}
            className="btn btn-secondary btn-lg"
          >
            <span>Start over</span>
          </button>
        </div>
      </div>
    );
  }

  const titles = ["What do you need?", "How many employees are in your company?", "Where do you operate?", "What matters most?", "What's your monthly budget?"];

  return (
    <div>
      <p className="eyebrow text-ink-500">
        Step {step + 1} of {total}
      </p>
      <div className="mt-2 flex gap-1.5" aria-hidden>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-[2px]", i <= step ? "bg-blue-500" : "bg-border")} />
        ))}
      </div>
      <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-display text-[26px] leading-8 font-semibold text-ink-900 outline-none">
        {titles[step]}
      </h2>
      {step === 3 ? <p className="mt-1 font-ui text-[14px] text-ink-600">Choose up to three.</p> : null}

      <div role={step === 3 ? "group" : "radiogroup"} aria-label={titles[step]} className="mt-5 grid gap-3 sm:grid-cols-2">
        {step === 0 &&
          categories.map((c) => (
            <Option key={c.slug} selected={a.category === c.slug} onClick={() => setA({ ...a, category: c.slug })} sub={c.description}>
              {c.name}
            </Option>
          ))}
        {step === 1 &&
          SIZES.map((s) => (
            <Option key={s} selected={a.size === s} onClick={() => setA({ ...a, size: s })}>
              {s} employees
            </Option>
          ))}
        {step === 2 && (
          <>
            {(
              [
                ["US", "United States"],
                ["CA", "Canada"],
                ["BOTH", "Both the US and Canada"],
              ] as const
            ).map(([k, label]) => (
              <Option key={k} selected={a.location === k} onClick={() => setA({ ...a, location: k, french: k === "US" ? "" : a.french })}>
                <span className="inline-flex items-center gap-2.5">
                  <MarketFlags markets={k === "BOTH" ? ["US", "CA"] : [k]} height={13} />
                  {label}
                </span>
              </Option>
            ))}
            {a.location && a.location !== "US" ? (
              <div className="sm:col-span-2">
                <p className="mt-2 mb-2 font-ui text-[15px] font-semibold text-ink-900">Do you need a French-language interface (for example, in Québec)?</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Option selected={a.french === "yes"} onClick={() => setA({ ...a, french: "yes" })}>
                    Yes
                  </Option>
                  <Option selected={a.french === "no"} onClick={() => setA({ ...a, french: "no" })}>
                    No
                  </Option>
                </div>
              </div>
            ) : null}
          </>
        )}
        {step === 3 &&
          PRIORITIES.map((pr) => {
            const on = a.priorities.includes(pr.key);
            return (
              <button
                key={pr.key}
                type="button"
                aria-pressed={on}
                onClick={() => setA({ ...a, priorities: on ? a.priorities.filter((x) => x !== pr.key) : a.priorities.length < 3 ? [...a.priorities, pr.key] : a.priorities })}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-4 text-left font-ui text-[15px] font-semibold transition-colors",
                  on ? "border-blue-500 bg-blue-50 text-ink-900 shadow-[0_0_0_1px_#0A65FC]" : "border-border-strong bg-white text-ink-900 hover:border-ink-400",
                )}
              >
                <span className={cn("inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2", on ? "border-blue-500 bg-blue-500 text-white" : "border-ink-300")}>
                  {on ? <Check size={11} weight="bold" aria-hidden /> : null}
                </span>
                {pr.label}
              </button>
            );
          })}
        {step === 4 &&
          BUDGETS.map((b) => (
            <Option key={b} selected={a.budget === b} onClick={() => setA({ ...a, budget: b })}>
              {b}
            </Option>
          ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn btn-secondary btn-md disabled:invisible">
          <ArrowLeft size={16} aria-hidden />
          <span>Back</span>
        </button>
        <button type="button" onClick={() => canNext && setStep((s) => s + 1)} aria-disabled={!canNext} className="btn btn-primary btn-lg">
          <span>{step === total - 1 ? "See my shortlist" : "Next"}</span>
          <span className="btn-icon-trailing inline-flex">
            <ArrowRight size={17} weight="bold" aria-hidden />
          </span>
        </button>
      </div>
    </div>
  );
}
