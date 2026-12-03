"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, Minus, Plus } from "@/components/icons";
import type { CostPlan, CostSeries } from "@/lib/cost";
import { formatMonth } from "@/lib/format";

export type { CostSeries } from "@/lib/cost";

type Tier = 0 | 1 | 2;
type Period = "month" | "year";

/*
 * Categorical slots, in fixed order, checked with the dataviz palette validator against white (all pairs):
 * worst CVD ΔE 9.2, worst normal-vision ΔE 25.8. Aqua sits under 3:1, so lines are direct-labeled and a table is provided.
 */
const COLORS = ["#0A65FC", "#EB6834", "#1BAF7A", "#B5179E"];
const EXTRA = "#8E8E96";
const GRID = "#EEF1F7";
const AXIS = "#D5DCE8";
const INK = "#1D1D1F";
const MUTED = "#6E6E76";
const EPS = 0.005;
const TIER_HELP = ["Each vendor's entry plan.", "Each vendor's middle plan.", "Each vendor's most complete plan."];

interface Line {
  s: CostSeries;
  color: string;
  plan: CostPlan;
  limit: number;
  /** Monthly list price for n people, or null when the vendor only quotes that size. */
  at: (n: number) => number | null;
}

function pick(plans: CostPlan[], tier: Tier): CostPlan {
  if (tier === 0) return plans[0];
  if (tier === 2) return plans[plans.length - 1];
  return plans[Math.ceil((plans.length - 1) / 2)];
}

function niceStep(raw: number) {
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-9)));
  const f = raw / pow;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
}

function joinNames(names: string[]) {
  if (names.length <= 2) return names.join(" and ");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

type Measure = (text: string, weight: number, size?: number) => number;
const estimate: Measure = (t, w, size = 12) => t.length * (w >= 600 ? 0.58 : 0.54) * size;

/** Measures label text with the real UI font once it has loaded (an estimate is used during SSR). */
function useMeasure(ref: React.RefObject<HTMLElement | null>): Measure {
  const [measure, setMeasure] = useState<Measure>(() => estimate);
  useEffect(() => {
    const el = ref.current;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!el || !ctx) return;
    const family = getComputedStyle(el).fontFamily;
    let alive = true;
    const real: Measure = (t, w, size = 12) => {
      ctx.font = `${w} ${size}px ${family}`;
      return ctx.measureText(t).width;
    };
    (document.fonts?.ready ?? Promise.resolve()).then(() => alive && setMeasure(() => real));
    return () => {
      alive = false;
    };
  }, [ref]);
  return measure;
}

function Logo({ name, logo }: { name: string; logo?: string }) {
  const cls = "h-9 w-9 shrink-0 rounded-md border border-border bg-white";
  // Small vendor marks (mostly SVG) from /public/logos; next/image adds nothing here.
  // eslint-disable-next-line @next/next/no-img-element
  if (logo) return <img src={logo} alt="" className={`${cls} object-contain p-1`} />;
  const letters = name
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return <span className={`${cls} inline-flex items-center justify-center font-display text-[12px] font-bold text-ink-900`}>{letters}</span>;
}

function Segmented<T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full rounded-md border border-border-strong bg-white p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`h-8 rounded-[5px] px-3 font-ui text-[13px] font-semibold whitespace-nowrap transition-colors ${o.value === value ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-subtle hover:text-ink-900"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function RowShell({ href, children, onEnter, onLeave }: { href?: string; children: React.ReactNode; onEnter: () => void; onLeave: () => void }) {
  const cls =
    "group grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2.5 px-3 py-3.5 transition-colors hover:bg-surface-subtle focus-visible:bg-surface-subtle focus-visible:outline-none sm:px-4 @2xl:grid-cols-[36px_minmax(0,190px)_minmax(0,1fr)_minmax(120px,auto)] @2xl:gap-x-5";
  const events = { onMouseEnter: onEnter, onMouseLeave: onLeave, onFocus: onEnter, onBlur: onLeave };
  return href ? (
    <Link href={href} className={cls} {...events}>
      {children}
    </Link>
  ) : (
    <div className={cls} {...events}>
      {children}
    </div>
  );
}

/**
 * Cost calculator for "base fee + per-person fee" pricing. Compares vendors (with a plan-level switch) or one
 * vendor's plans: a ranked estimate at the chosen team size, a cost-by-team-size chart with direct labels,
 * a hover crosshair and click-to-select, the lowest-cost option by team size, and a data table.
 * Sizes above a vendor's published range are shown as "quote", never extrapolated.
 */
export function CostCalculator({
  series,
  currency,
  title,
  description = "Estimates from each vendor's published list prices. Pick your team size to compare.",
  kind = "products",
  subject,
  unitLabel = "employees",
  max = 100,
  initial = 15,
}: {
  series: CostSeries[];
  currency: "USD" | "CAD";
  title: string;
  description?: string;
  /** "products" compares vendors and adds a plan-level switch; "plans" compares one vendor's plans. */
  kind?: "products" | "plans";
  /** Vendor name when kind is "plans". */
  subject?: string;
  unitLabel?: string;
  max?: number;
  initial?: number;
}) {
  const uid = useId();
  const singular = unitLabel.replace(/s$/, "");
  const unit = (n: number) => (n === 1 ? singular : unitLabel);
  const sizeMax = Math.max(2, Math.min(max, Math.max(...series.map((s) => s.maxSize ?? max))));
  const start = Math.min(initial, sizeMax);

  const [size, setSize] = useState(start);
  const [draft, setDraft] = useState(String(start));
  const [tier, setTier] = useState<Tier>(0);
  const [period, setPeriod] = useState<Period>("month");
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  const showTier = kind === "products" && series.some((s) => s.plans.length > 1);
  const mult = period === "year" ? 12 : 1;
  const per = period === "year" ? "/yr" : "/mo";
  const perWord = period === "year" ? "a year" : "a month";

  const fmt = useMemo(() => {
    const locale = currency === "CAD" ? "en-CA" : "en-US";
    const whole = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 });
    const cents = new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const compact = new Intl.NumberFormat(locale, { style: "currency", currency, notation: "compact", maximumFractionDigits: 1 });
    return {
      whole: (v: number) => whole.format(Math.round(v)),
      cents: (v: number) => cents.format(v),
      price: (v: number) => (Number.isInteger(v) ? whole.format(v) : cents.format(v)),
      axis: (v: number) => (v >= 10000 ? compact.format(v) : whole.format(v)),
    };
  }, [currency]);

  const lines = useMemo<Line[]>(
    () =>
      series.map((s, i) => {
        const plan = kind === "products" ? pick(s.plans, tier) : s.plans[0];
        const limit = Math.min(s.maxSize ?? sizeMax, sizeMax);
        return { s, color: COLORS[i] ?? EXTRA, plan, limit, at: (n: number) => (n > limit ? null : plan.base + plan.perPerson * n) };
      }),
    [series, kind, tier, sizeMax],
  );
  const byId = useMemo(() => new Map(lines.map((l) => [l.s.id, l])), [lines]);
  const names = (ids: string[]) => joinNames(ids.map((id) => byId.get(id)?.s.name ?? id));

  const setN = (n: number) => {
    const v = Math.max(1, Math.min(sizeMax, Math.round(n)));
    setSize(v);
    setDraft(String(v));
  };

  /* Ranking at the selected size */
  const priced = lines.filter((l) => l.at(size) !== null).sort((a, b) => (a.at(size) as number) - (b.at(size) as number) || lines.indexOf(a) - lines.indexOf(b));
  const quoted = lines.filter((l) => l.at(size) === null);
  const low = priced.length ? (priced[0].at(size) as number) : 0;
  const high = priced.length ? (priced[priced.length - 1].at(size) as number) : 0;

  /* Lowest-cost option at every size, merged into ranges */
  const segments = useMemo(() => {
    const out: { from: number; to: number; ids: string[] }[] = [];
    for (let n = 1; n <= sizeMax; n++) {
      const vals = lines.map((l) => ({ id: l.s.id, v: l.at(n) })).filter((x): x is { id: string; v: number } => x.v !== null);
      if (!vals.length) continue;
      const min = Math.min(...vals.map((x) => x.v));
      const ids = vals.filter((x) => x.v - min < EPS).map((x) => x.id);
      const last = out[out.length - 1];
      if (last && last.to === n - 1 && last.ids.join("|") === ids.join("|")) last.to = n;
      else out.push({ from: n, to: n, ids });
    }
    return out;
  }, [lines, sizeMax]);

  const cur = segments.find((g) => size >= g.from && size <= g.to);
  let insight = "";
  if (cur && priced.length) {
    const many = cur.ids.length > 1;
    const lead =
      kind === "plans"
        ? `At ${size} ${unit(size)}, ${names(cur.ids)} ${many ? "are the least expensive plans" : "is the least expensive plan"} at ${fmt.whole(low * mult)}${per}.`
        : `At ${size} ${unit(size)}, ${names(cur.ids)} ${many ? "tie for the lowest price" : "has the lowest price"} at ${fmt.whole(low * mult)}${per}.`;
    const idx = segments.indexOf(cur);
    const differs = (g: { ids: string[] }) => !cur.ids.every((id) => g.ids.includes(id));
    const next = segments.slice(idx + 1).find(differs);
    const prev = segments.slice(0, idx).reverse().find(differs);
    let tail = "";
    if (next) tail = ` From ${next.from} ${unit(next.from)}, ${names(next.ids)} ${next.ids.length > 1 ? "cost less" : "costs less"}.`;
    else if (prev) tail = ` Below ${cur.from} ${unit(cur.from)}, ${names(prev.ids)} ${prev.ids.length > 1 ? "cost less" : "costs less"}.`;
    else if (priced.length > 1 && high - low > EPS) tail = ` The ${kind === "plans" ? "priciest plan" : "most expensive option"} costs ${fmt.whole((high - low) * mult)} more ${perWord}.`;
    insight = lead + tail;
  }
  const single = showTier && tier > 0 ? lines.filter((l) => l.s.plans.length === 1).map((l) => l.s.name) : [];

  /* Chart geometry */
  const wrapRef = useRef<HTMLDivElement>(null);
  const measure = useMeasure(wrapRef);
  const [width, setWidth] = useState(720);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const narrow = width < 560;
  const H = narrow ? 250 : 310;

  const peak = Math.max(1, ...lines.map((l) => (l.at(l.limit) ?? 0) * mult));
  const yStep = niceStep(peak / 4);
  const yMax = Math.ceil(peak / yStep - 1e-9) * yStep;
  const yTicks = Array.from({ length: Math.round(yMax / yStep) + 1 }, (_, i) => i * yStep);
  const xStep = niceStep(sizeMax / 4);
  const xTicks = [1];
  for (let t = xStep; t < sizeMax - xStep * 0.4; t += xStep) xTicks.push(t);
  xTicks.push(sizeMax);

  /* Vendors with identical prices share one line: the first is solid, the others dash over it so every color shows. */
  const groups = useMemo(() => {
    const m = new Map<string, Line[]>();
    lines.forEach((l) => {
      const k = `${l.plan.base}|${l.plan.perPerson}|${l.limit}`;
      m.set(k, [...(m.get(k) ?? []), l]);
    });
    return [...m.values()];
  }, [lines]);
  const groupName = (g: Line[]) => g.map((l) => l.s.name).join(" · ");
  const fullGroups = groups.filter((g) => g[0].limit === sizeMax);

  const ml = Math.ceil(Math.max(...yTicks.map((t) => measure(fmt.axis(t), 500, 11)))) + 14;
  const mr = narrow ? 14 : Math.min(210, Math.max(40, ...fullGroups.map((g) => measure(groupName(g), 600, 12) + g.length * 11)) + 28);
  const mt = 34;
  const mb = 42;
  const pw = Math.max(120, width - ml - mr);
  const ph = H - mt - mb;
  const x = (n: number) => ml + ((n - 1) / (sizeMax - 1)) * pw;
  const y = (v: number) => mt + ph - (v / yMax) * ph;
  const isOn = (g: Line[]) => !active || g.some((l) => l.s.id === active);

  /* End-of-line labels: stacked without overlap, with a short leader back to each line end */
  const labels = (() => {
    if (narrow) return [];
    const GAP = 18;
    const items = fullGroups.map((g) => ({ g, target: y((g[0].at(sizeMax) as number) * mult), ly: 0 })).sort((a, b) => a.target - b.target);
    let prevY = -Infinity;
    items.forEach((it) => {
      it.ly = Math.max(it.target, prevY + GAP, mt + 4);
      prevY = it.ly;
    });
    for (let i = items.length - 1; i >= 0; i--) {
      const cap = i === items.length - 1 ? mt + ph : items[i + 1].ly - GAP;
      items[i].ly = Math.min(items[i].ly, cap);
    }
    return items;
  })();

  const mx = x(size);
  const tagText = `${size} ${unit(size)}`;
  const tagW = measure(tagText, 600, 11) + 16;
  const tagX = Math.min(Math.max(mx - tagW / 2, ml - 6), ml + pw - tagW + 6);

  function nAt(e: React.PointerEvent<SVGRectElement>) {
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return null;
    const box = svg.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * width;
    return Math.max(1, Math.min(sizeMax, Math.round(1 + ((px - ml) / pw) * (sizeMax - 1))));
  }

  const tipRows =
    hover === null
      ? []
      : lines
          .map((l) => ({ l, v: l.at(hover) }))
          .sort((a, b) => (a.v === null ? 1 : b.v === null ? -1 : a.v - b.v || lines.indexOf(a.l) - lines.indexOf(b.l)));
  const TIP_W = 236;
  const tipLeft = hover === null ? 0 : x(hover) + 14 + TIP_W > width ? x(hover) - 14 - TIP_W : x(hover) + 14;

  /* Footer facts */
  const dates = [...new Set(series.map((s) => s.checked).filter((d): d is string => Boolean(d)))].sort();
  const checked = dates.length ? (dates.length === 1 || formatMonth(dates[0]) === formatMonth(dates[dates.length - 1]) ? formatMonth(dates[0]) : `${formatMonth(dates[0])} to ${formatMonth(dates[dates.length - 1])}`) : null;
  const sources = [...new Map(series.filter((s) => s.source).map((s) => [s.source as string, kind === "plans" ? `${subject ?? s.name} pricing` : `${s.name} pricing`])).entries()];
  const limits = [...new Map(series.filter((s) => s.maxSize && s.maxSize < max).map((s) => [kind === "plans" ? (subject ?? s.name) : s.name, s.maxSize as number])).entries()];
  const tableSizes = [...new Set([1, 5, 10, 25, 50, 75, 100, size])].filter((n) => n <= sizeMax).sort((a, b) => a - b);
  const presets = [...new Set([5, 10, 25, 50, 100].filter((n) => n < sizeMax).concat(sizeMax))];

  return (
    <figure className="@container overflow-hidden rounded-lg border border-border bg-white" aria-labelledby={`${uid}-title`}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 px-4 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <figcaption id={`${uid}-title`} className="font-display text-[19px] leading-6 font-semibold text-ink-900">
            {title}
          </figcaption>
          <p className="mt-1 max-w-[60ch] font-ui text-[13px] leading-5 text-ink-600">{description}</p>
        </div>
        {checked ? (
          <p className="shrink-0 rounded-[4px] border border-border bg-surface-subtle px-2 py-1 font-ui text-[12px] font-medium text-ink-600">
            Prices checked <span className="font-semibold text-ink-900">{checked}</span>
          </p>
        ) : null}
      </div>

      {/* Controls */}
      <div className="mx-4 mt-5 rounded-md border border-border bg-surface-subtle p-4 sm:mx-6 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <label htmlFor={`${uid}-size`} className="block font-ui text-[13px] font-semibold text-ink-900">
              Team size
            </label>
            <div className="mt-2 flex items-center gap-2.5">
              <div className="flex h-10 items-stretch overflow-hidden rounded-md border border-border-strong bg-white">
                <button type="button" aria-label={`One fewer ${singular}`} disabled={size <= 1} onClick={() => setN(size - 1)} className="grid w-9 place-items-center text-ink-600 transition-colors hover:bg-surface-subtle hover:text-ink-900 disabled:opacity-35">
                  <Minus size={14} weight="bold" aria-hidden />
                </button>
                <input
                  id={`${uid}-size`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={sizeMax}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    const v = Number(e.target.value);
                    if (Number.isInteger(v) && v >= 1 && v <= sizeMax) setSize(v);
                  }}
                  onBlur={() => setDraft(String(size))}
                  className="w-16 [appearance:textfield] border-x border-border text-center font-display text-[18px] font-semibold text-ink-900 tabular outline-none focus-visible:bg-blue-50 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button type="button" aria-label={`One more ${singular}`} disabled={size >= sizeMax} onClick={() => setN(size + 1)} className="grid w-9 place-items-center text-ink-600 transition-colors hover:bg-surface-subtle hover:text-ink-900 disabled:opacity-35">
                  <Plus size={14} weight="bold" aria-hidden />
                </button>
              </div>
              <span className="font-ui text-[14px] text-ink-600">{unit(size)}</span>
            </div>
          </div>
          <div role="group" aria-label="Common team sizes" className="flex flex-wrap gap-1.5">
            {presets.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === size}
                onClick={() => setN(n)}
                className={`h-8 min-w-11 rounded-[5px] border px-2.5 font-ui text-[13px] font-semibold tabular transition-colors ${n === size ? "border-ink-900 bg-ink-900 text-white" : "border-border-strong bg-white text-ink-700 hover:border-ink-400 hover:text-ink-900"}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <input type="range" min={1} max={sizeMax} value={size} onChange={(e) => setN(Number(e.target.value))} aria-label="Team size" aria-valuetext={`${size} ${unit(size)}`} className="mt-4 block w-full cursor-pointer accent-[#0A65FC]" />
        <div className="mt-1 flex justify-between font-ui text-[11px] text-ink-500 tabular" aria-hidden>
          <span>1</span>
          <span>{sizeMax}</span>
        </div>

        <div className="mt-4 flex flex-wrap items-start gap-x-8 gap-y-4 border-t border-border pt-4">
          {showTier ? (
            <div>
              <p className="font-ui text-[13px] font-semibold text-ink-900">Plan level</p>
              <div className="mt-2">
                <Segmented
                  label="Plan level"
                  value={tier}
                  onChange={setTier}
                  options={[
                    { value: 0, label: "Entry" },
                    { value: 1, label: "Mid-tier" },
                    { value: 2, label: "Top" },
                  ]}
                />
              </div>
              <p className="mt-1.5 max-w-[42ch] font-ui text-[12px] leading-4 text-ink-500">
                {TIER_HELP[tier]}
                {single.length ? ` ${joinNames(single)} ${single.length > 1 ? "have" : "has"} one plan, shown at every level.` : ""}
              </p>
            </div>
          ) : null}
          <div>
            <p className="font-ui text-[13px] font-semibold text-ink-900">Show cost</p>
            <div className="mt-2">
              <Segmented
                label="Show cost"
                value={period}
                onChange={setPeriod}
                options={[
                  { value: "month", label: "Monthly" },
                  { value: "year", label: "Annual" },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Ranked estimate */}
      <div className="px-4 pt-6 sm:px-6">
        <h3 className="font-display text-[17px] leading-6 font-semibold text-ink-900">
          Estimated {period === "year" ? "annual" : "monthly"} cost for {size} {unit(size)}
        </h3>
        {insight ? <p className="mt-1.5 max-w-[72ch] font-body text-[15px] leading-6 text-ink-700">{insight}</p> : null}

        <ol className="mt-4 divide-y divide-border overflow-hidden rounded-md border border-border">
          {priced.map((l) => {
            const c = l.at(size) as number;
            const lowest = c - low < EPS;
            const pct = high > 0 ? Math.max(3, (c / high) * 100) : 0;
            const dim = active !== null && active !== l.s.id;
            return (
              <li key={l.s.id} className={`transition-opacity ${dim ? "opacity-55" : ""}`}>
                <RowShell href={l.s.href} onEnter={() => setActive(l.s.id)} onLeave={() => setActive(null)}>
                  {kind === "products" ? <Logo name={l.s.name} logo={l.s.logo} /> : <span aria-hidden className="mx-auto h-3 w-3 rounded-[3px]" style={{ background: l.color }} />}
                  <div className="min-w-0">
                    <p className={`font-ui text-[15px] leading-5 font-semibold [overflow-wrap:anywhere] text-ink-900 ${l.s.href ? "group-hover:text-blue-500" : ""}`}>{l.s.name}</p>
                    <p className="mt-0.5 truncate font-ui text-[12px] leading-4 text-ink-500">
                      {kind === "products" ? (
                        <>
                          {l.plan.name}
                          {showTier && tier > 0 && l.s.plans.length === 1 ? <span className="text-ink-400"> · only plan</span> : null}
                        </>
                      ) : (
                        `${fmt.price(l.plan.base)} base + ${fmt.price(l.plan.perPerson)} per ${singular}`
                      )}
                    </p>
                  </div>
                  <div className="col-span-2 col-start-2 row-start-2 min-w-0 @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1">
                    <div className="h-1.5 w-full rounded-[3px] bg-[#EEF1F7]" aria-hidden>
                      <div className="h-full rounded-[3px] transition-[width] duration-200" style={{ width: `${pct}%`, background: l.color }} />
                    </div>
                    <p className="mt-1.5 font-ui text-[12px] leading-4 text-ink-500 tabular">
                      {period === "year" ? "(" : ""}
                      {fmt.price(l.plan.base)} + {fmt.price(l.plan.perPerson)} × {size}
                      {period === "year" ? ") × 12 months" : ""}
                      <span className="text-ink-400"> · </span>
                      {fmt.cents((c * mult) / size)} per {singular} {perWord}
                    </p>
                  </div>
                  <div className="col-start-3 row-start-1 text-right @2xl:col-start-4">
                    <p className="font-display text-[20px] leading-6 font-semibold text-ink-900 tabular">
                      {fmt.whole(c * mult)}
                      <span className="font-ui text-[12px] font-medium text-ink-500">{per}</span>
                    </p>
                    {lowest ? (
                      <span className="mt-1 inline-flex items-center gap-1 rounded-[4px] bg-green-50 px-1.5 py-0.5 font-ui text-[11px] leading-4 font-semibold text-green-800">
                        <Check size={11} weight="bold" aria-hidden />
                        Lowest
                      </span>
                    ) : (
                      <p className="mt-1 font-ui text-[12px] leading-4 text-ink-500 tabular">+{fmt.whole((c - low) * mult)} vs lowest</p>
                    )}
                  </div>
                </RowShell>
              </li>
            );
          })}
          {quoted.map((l) => (
            <li key={l.s.id}>
              <RowShell href={l.s.href} onEnter={() => setActive(l.s.id)} onLeave={() => setActive(null)}>
                {kind === "products" ? <Logo name={l.s.name} logo={l.s.logo} /> : <span aria-hidden className="mx-auto h-3 w-3 rounded-[3px]" style={{ background: l.color }} />}
                <div className="min-w-0">
                  <p className={`font-ui text-[15px] leading-5 font-semibold [overflow-wrap:anywhere] text-ink-900 ${l.s.href ? "group-hover:text-blue-500" : ""}`}>{l.s.name}</p>
                  <p className="mt-0.5 truncate font-ui text-[12px] leading-4 text-ink-500">{kind === "products" ? l.plan.name : "Custom quote"}</p>
                </div>
                <p className="col-span-2 col-start-2 row-start-2 font-ui text-[12px] leading-4 text-ink-500 @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1">
                  Published prices cover up to {l.limit} {unit(l.limit)}. Larger teams get a custom quote.
                </p>
                <p className="col-start-3 row-start-1 text-right font-display text-[16px] font-semibold text-ink-700 @2xl:col-start-4">Quote</p>
              </RowShell>
            </li>
          ))}
        </ol>
      </div>

      {/* Cost by team size */}
      <div className="px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h3 id={`${uid}-chart`} className="font-display text-[17px] leading-6 font-semibold text-ink-900">
              How the cost grows with your team
            </h3>
            <p className="mt-0.5 font-ui text-[12px] text-ink-500">
              {period === "year" ? "Annual" : "Monthly"} cost ({currency}). {narrow ? "Tap the chart to pick a team size." : "Hover to compare any size; click to select it."}
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-ui text-[12px] text-ink-600" aria-label="Legend">
            {lines.map((l) => (
              <li key={l.s.id} className={`flex items-center gap-1.5 transition-opacity ${active && active !== l.s.id ? "opacity-40" : ""}`} onMouseEnter={() => setActive(l.s.id)} onMouseLeave={() => setActive(null)}>
                <span aria-hidden className="h-[3px] w-4 rounded-[2px]" style={{ background: l.color }} />
                {l.s.name}
              </li>
            ))}
          </ul>
        </div>

        <div ref={wrapRef} className="relative mt-3 font-ui">
          <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} className="block max-w-full touch-manipulation select-none" role="img" aria-labelledby={`${uid}-chart`} aria-describedby={`${uid}-table`}>
            {yTicks.map((t) => (
              <g key={t}>
                <line x1={ml} x2={ml + pw} y1={y(t)} y2={y(t)} stroke={t === 0 ? AXIS : GRID} />
                <text x={ml - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill={MUTED} className="tabular">
                  {fmt.axis(t)}
                </text>
              </g>
            ))}
            {xTicks.map((t) => (
              <text key={t} x={x(t)} y={mt + ph + 18} textAnchor={t === 1 ? "start" : t === sizeMax ? "end" : "middle"} fontSize={11} fill={MUTED} className="tabular">
                {t}
              </text>
            ))}
            <text x={ml + pw / 2} y={H - 4} textAnchor="middle" fontSize={11} fill={MUTED}>
              Team size ({unitLabel})
            </text>

            {/* Lines */}
            {groups.map((g) =>
              g.map((l, i) => (
                <line
                  key={l.s.id}
                  x1={x(1)}
                  y1={y((l.at(1) as number) * mult)}
                  x2={x(l.limit)}
                  y2={y((l.at(l.limit) as number) * mult)}
                  stroke={l.color}
                  strokeWidth={active && isOn(g) ? 3 : 2}
                  strokeLinecap={i ? "butt" : "round"}
                  strokeDasharray={i ? `7 ${7 * (g.length - 1)}` : undefined}
                  strokeDashoffset={i ? -7 * (i - 1) : undefined}
                  opacity={isOn(g) ? 1 : 0.18}
                  style={{ transition: "opacity 150ms" }}
                />
              )),
            )}

            {/* Vendors that only quote above a size: end cap + note */}
            {groups
              .filter((g) => g[0].limit < sizeMax)
              .map((g) => {
                const ex = x(g[0].limit);
                const ey = y((g[0].at(g[0].limit) as number) * mult);
                const text = `${groupName(g)}: quote above ${g[0].limit}`;
                const tw = measure(text, 500, 11);
                const right = ex + 9 + tw <= ml + pw;
                return (
                  <g key={`end-${g[0].s.id}`} opacity={isOn(g) ? 1 : 0.18}>
                    <circle cx={ex} cy={ey} r={4} fill="#fff" stroke={g[0].color} strokeWidth={2} />
                    {!narrow ? (
                      <text x={right ? ex + 9 : ex - 9} y={ey - 8} textAnchor={right ? "start" : "end"} fontSize={11} fontWeight={500} fill={MUTED} stroke="#fff" strokeWidth={4} paintOrder="stroke" strokeLinejoin="round">
                        {text}
                      </text>
                    ) : null}
                  </g>
                );
              })}

            {/* Hover crosshair */}
            {hover !== null && hover !== size ? <line x1={x(hover)} x2={x(hover)} y1={mt} y2={mt + ph} stroke="#B9BCC6" strokeWidth={1} /> : null}
            {hover !== null && hover !== size
              ? lines.map((l) => {
                  const v = l.at(hover);
                  return v === null ? null : <circle key={`h-${l.s.id}`} cx={x(hover)} cy={y(v * mult)} r={3.5} fill={l.color} stroke="#fff" strokeWidth={1.5} />;
                })
              : null}

            {/* Selected size */}
            <line x1={mx} x2={mx} y1={mt - 4} y2={mt + ph} stroke={INK} strokeWidth={1} strokeDasharray="3 3" />
            {groups.map((g) => {
              const v = g[0].at(size);
              return v === null ? null : <circle key={`d-${g[0].s.id}`} cx={mx} cy={y(v * mult)} r={5} fill={g[0].color} stroke="#fff" strokeWidth={2} opacity={isOn(g) ? 1 : 0.18} />;
            })}
            <g aria-hidden>
              <rect x={tagX} y={6} width={tagW} height={21} rx={4} fill={INK} />
              <text x={tagX + tagW / 2} y={20.5} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff" className="tabular">
                {tagText}
              </text>
            </g>

            {/* Direct labels */}
            {labels.map(({ g, target, ly }) => {
              const x0 = ml + pw;
              let cx = x0 + 16;
              return (
                <g key={`l-${g[0].s.id}`} opacity={isOn(g) ? 1 : 0.25} style={{ transition: "opacity 150ms" }}>
                  <polyline points={`${x0 + 3},${target} ${x0 + 9},${target} ${x0 + 13},${ly}`} fill="none" stroke="#B9BCC6" strokeWidth={1} />
                  {g.map((l) => {
                    const r = <rect key={l.s.id} x={cx} y={ly - 4} width={8} height={8} rx={2} fill={l.color} />;
                    cx += 11;
                    return r;
                  })}
                  <text x={cx + 2} y={ly + 4} fontSize={12} fontWeight={600} fill={INK}>
                    {groupName(g)}
                  </text>
                </g>
              );
            })}

            <rect
              x={ml}
              y={mt}
              width={pw}
              height={ph}
              fill="transparent"
              className="cursor-crosshair"
              onPointerMove={(e) => {
                if (e.pointerType !== "touch") setHover(nAt(e));
              }}
              onPointerLeave={() => setHover(null)}
              onPointerDown={(e) => {
                const n = nAt(e);
                if (n !== null) setN(n);
                if (e.pointerType === "touch") setHover(null);
              }}
            />
          </svg>

          {hover !== null ? (
            <div className="pointer-events-none absolute z-10 rounded-md border border-border bg-white p-3 shadow-md" style={{ left: tipLeft, top: mt, width: TIP_W }} role="presentation">
              <p className="font-ui text-[12px] font-semibold text-ink-900 tabular">
                {hover} {unit(hover)}
                {hover !== size ? <span className="font-medium text-ink-500"> · click to select</span> : null}
              </p>
              <ul className="mt-2 space-y-1.5">
                {tipRows.map(({ l, v }) => (
                  <li key={l.s.id} className="flex items-center gap-2 font-ui text-[12px] leading-4">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-[2px]" style={{ background: l.color }} />
                    <span className="min-w-0 flex-1 truncate text-ink-700">{l.s.name}</span>
                    <span className="font-semibold text-ink-900 tabular">{v === null ? "Quote" : `${fmt.whole(v * mult)}${per}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {segments.length > 1 ? (
          <div className="mt-3">
            <p className="font-ui text-[12px] font-semibold text-ink-700">Lowest cost by team size</p>
            <div className="mt-2" style={{ paddingLeft: narrow ? 0 : ml, paddingRight: narrow ? 0 : mr }}>
              <div className="relative h-2.5" aria-hidden>
                {segments.map((g) => {
                  const a = Math.max(0, (g.from - 1.5) / (sizeMax - 1));
                  const b = Math.min(1, (g.to - 0.5) / (sizeMax - 1));
                  return (
                    <div key={g.from} className="absolute inset-y-0 flex flex-col overflow-hidden rounded-[2px] border-r-2 border-white last:border-r-0" style={{ left: `${a * 100}%`, width: `${(b - a) * 100}%` }}>
                      {g.ids.map((id) => (
                        <span key={id} className="flex-1" style={{ background: byId.get(id)?.color }} />
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-ui text-[12px] leading-4 text-ink-600">
              {segments.map((g) => (
                <li key={g.from} className="tabular">
                  <span className="font-semibold text-ink-900">{g.from === g.to ? g.from : `${g.from}–${g.to}`}</span> {names(g.ids)}
                  {g.ids.length > 1 ? " (tie)" : ""}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {/* Table, sources and caveats */}
      <div className="mt-6 border-t border-border px-4 py-4 sm:px-6">
        <details>
          <summary className="cursor-pointer font-ui text-[13px] font-semibold text-blue-500">View data table</summary>
          <div className="mt-3 overflow-x-auto">
            <table id={`${uid}-table`} className="w-full min-w-[480px] font-ui text-[13px] tabular">
              <caption className="sr-only">
                {period === "year" ? "Annual" : "Monthly"} cost by team size in {currency}
              </caption>
              <thead>
                <tr className="border-b border-border text-left align-bottom text-ink-600">
                  <th className="py-2 pr-3 font-semibold">Team size</th>
                  {lines.map((l) => (
                    <th key={l.s.id} className="py-2 pr-3 text-right font-semibold">
                      {l.s.name}
                      <span className="block text-[11px] font-normal text-ink-500">{kind === "products" ? l.plan.name : `${fmt.price(l.plan.base)} + ${fmt.price(l.plan.perPerson)}/${singular}`}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableSizes.map((n) => (
                  <tr key={n} className={`border-b border-border/70 ${n === size ? "bg-blue-50 font-semibold text-ink-900" : "text-ink-700"}`}>
                    <td className="py-2 pr-3">{n}</td>
                    {lines.map((l) => {
                      const v = l.at(n);
                      return (
                        <td key={l.s.id} className="py-2 pr-3 text-right">
                          {v === null ? "Quote" : fmt.whole(v * mult)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <div className="mt-3 space-y-1 font-ui text-[12px] leading-5 text-ink-500">
          {sources.length ? (
            <p>
              Source:{" "}
              {sources.map(([url, label], i) => (
                <span key={url}>
                  {i ? ", " : ""}
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline decoration-border-strong underline-offset-2 hover:text-blue-500">
                    {label}
                  </a>
                </span>
              ))}
              {checked ? `, checked ${checked}` : ""}.
            </p>
          ) : null}
          {limits.map(([name, n]) => (
            <p key={name}>
              {name}&rsquo;s published prices apply up to {n} {unit(n)}; larger teams get a custom quote.
            </p>
          ))}
          <p>List prices before tax. Add-ons, setup fees and introductory discounts aren&rsquo;t included, and annual figures are 12 times the monthly price rather than an annual-billing rate. Confirm with each vendor.</p>
        </div>
      </div>
    </figure>
  );
}
