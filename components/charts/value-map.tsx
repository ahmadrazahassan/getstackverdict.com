"use client";

/* eslint-disable @next/next/no-img-element */
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

export interface ValuePoint {
  slug: string;
  /** Full product name (tooltip, table, screen readers) */
  name: string;
  /** Short label drawn on the chart */
  label: string;
  logo?: string;
  score: number;
  value: number;
  /** Top-pick label when the product is one of the category's picks */
  pick?: string;
}

type Quadrant = "Best all-round" | "Premium performers" | "Budget-friendly" | "Specialist fit";

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const BLUE = "#0A65FC";
const R = 6; // 12px marker
const LABEL_H = 16;
const GRID = "#EEF1F7";
const AXIS = "#D5DCE8";
const MEDIAN = "#9AA6BD";
const TICK = "#6E6E76";

const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

function median(v: number[]) {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function domain(v: number[]): [number, number] {
  return [Math.max(0, Math.floor((Math.min(...v) - 3) / 5) * 5), Math.min(100, Math.ceil((Math.max(...v) + 3) / 5) * 5)];
}

function ticks([a, b]: [number, number]) {
  const step = b - a > 40 ? 10 : 5;
  const out: number[] = [];
  for (let v = a; v <= b; v += step) out.push(v);
  return out;
}

function quadrantOf(p: ValuePoint, mv: number, ms: number): Quadrant {
  const highScore = p.score >= ms;
  const highValue = p.value >= mv;
  if (highScore && highValue) return "Best all-round";
  if (highScore) return "Premium performers";
  if (highValue) return "Budget-friendly";
  return "Specialist fit";
}

type Measure = (text: string, weight: number, size?: number) => number;
const estimate: Measure = (t, w, size = 12) => t.length * (w >= 600 ? 0.575 : 0.54) * size;

/** Measures label text with the real UI font once it has loaded (falls back to an estimate for SSR). */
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

function Logo({ name, logo, className }: { name: string; logo?: string; className: string }) {
  if (logo) return <img src={logo} alt="" className={`${className} object-contain p-1`} />;
  const initials = name
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return <span className={`${className} inline-flex items-center justify-center font-display text-[12px] font-bold text-ink-900`}>{initials}</span>;
}

/**
 * Value map: Verdict Score (y) against value for money (x), split into quadrants at the category median.
 * Labels are placed with collision avoidance (leader lines when nudged, tooltip-only when nothing fits),
 * every point is a focusable link with a hover/focus card, and a data table mirrors the chart.
 */
export function ValueMap({ points }: { points: ValuePoint[] }) {
  const router = useRouter();
  const titleId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const measure = useMeasure(wrapRef);
  const [width, setWidth] = useState(760);
  const [active, setActive] = useState<number | null>(null);
  const pointerType = useRef<string>("mouse");
  const usingKeyboard = useRef(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key.startsWith("Arrow")) usingKeyboard.current = true;
    };
    const onPointer = () => {
      usingKeyboard.current = false;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const L = useMemo(() => {
    const narrow = width < 560;
    const H = narrow ? 380 : 460;
    const M = { top: 12, right: narrow ? 8 : 16, bottom: 52, left: narrow ? 40 : 52 };
    const iw = width - M.left - M.right;
    const ih = H - M.top - M.bottom;
    const xd = domain(points.map((p) => p.value));
    const yd = domain(points.map((p) => p.score));
    const sx = (v: number) => M.left + ((v - xd[0]) / (xd[1] - xd[0])) * iw;
    const sy = (v: number) => M.top + ih - ((v - yd[0]) / (yd[1] - yd[0])) * ih;
    const mv = median(points.map((p) => p.value));
    const ms = median(points.map((p) => p.score));

    // Spread points that share identical coordinates so none hides another.
    const groups = new Map<string, number[]>();
    points.forEach((p, i) => groups.set(`${p.value}|${p.score}`, [...(groups.get(`${p.value}|${p.score}`) ?? []), i]));
    const pos = points.map((p, i) => {
      let cx = sx(p.value);
      let cy = sy(p.score);
      const g = groups.get(`${p.value}|${p.score}`) ?? [];
      if (g.length > 1) {
        const a = (g.indexOf(i) / g.length) * Math.PI * 2 - Math.PI / 2;
        cx += Math.cos(a) * 7;
        cy += Math.sin(a) * 7;
      }
      return { cx, cy };
    });
    const dots: Box[] = pos.map(({ cx, cy }) => ({ x: cx - R - 2, y: cy - R - 2, w: 2 * R + 4, h: 2 * R + 4 }));

    // Quadrant names sit in the plot corners; any that would cover a point are dropped.
    const qSize = 10.5;
    const quads = (
      [
        { text: "Premium performers", x: M.left + 10, y: M.top + 10, anchor: "start" },
        { text: "Best all-round", x: M.left + iw - 10, y: M.top + 10, anchor: "end" },
        { text: "Specialist fit", x: M.left + 10, y: M.top + ih - 24, anchor: "start" },
        { text: "Budget-friendly", x: M.left + iw - 10, y: M.top + ih - 24, anchor: "end" },
      ] as const
    )
      .map((q) => {
        const w = measure(q.text.toUpperCase(), 600, qSize) + q.text.length * 0.7;
        const box: Box = { x: q.anchor === "start" ? q.x : q.x - w, y: q.y, w, h: 14 };
        return { ...q, box };
      })
      .filter((q) => !narrow && !dots.some((d) => overlaps(d, q.box)));

    // Collision-avoiding labels: picks first, then by combined score; nudged labels get a leader line.
    const order = points
      .map((_, i) => i)
      .sort((a, b) => Number(Boolean(points[b].pick)) - Number(Boolean(points[a].pick)) || points[b].score + points[b].value - (points[a].score + points[a].value));
    const placed: Box[] = [];
    const labels: ((Box & { leader: boolean }) | null)[] = points.map(() => null);
    const inside = (b: Box) => b.x >= M.left + 2 && b.y >= M.top + 2 && b.x + b.w <= M.left + iw - 2 && b.y + b.h <= M.top + ih - 2;
    const k = Math.SQRT1_2;
    for (const i of order) {
      const p = points[i];
      const { cx, cy } = pos[i];
      const w = Math.ceil(measure(p.label, p.pick ? 600 : 500)) + 2;
      const h = LABEL_H;
      search: for (const d of [4, 12, 24, 38]) {
        const e = R + d;
        const candidates = [
          { x: cx + e, y: cy - h / 2 },
          { x: cx - e - w, y: cy - h / 2 },
          { x: cx - w / 2, y: cy - e - h },
          { x: cx - w / 2, y: cy + e },
          { x: cx + e * k, y: cy - e * k - h },
          { x: cx + e * k, y: cy + e * k },
          { x: cx - e * k - w, y: cy - e * k - h },
          { x: cx - e * k - w, y: cy + e * k },
        ];
        for (const c of candidates) {
          const b = { x: c.x, y: c.y, w, h };
          if (!inside(b) || placed.some((o) => overlaps(o, b)) || dots.some((o, j) => j !== i && overlaps(o, b)) || quads.some((q) => overlaps(q.box, b))) continue;
          placed.push(b);
          labels[i] = { ...b, leader: d > 4 };
          break search;
        }
      }
    }

    const byScore = [...points].sort((a, b) => b.score - a.score || b.value - a.value);
    const byValue = [...points].sort((a, b) => b.value - a.value || b.score - a.score);
    const byBalance = [...points].sort((a, b) => b.score + b.value - (a.score + a.value));

    return { narrow, H, M, iw, ih, xd, yd, sx, sy, mv, ms, pos, quads, labels, xt: ticks(xd), yt: ticks(yd), highlights: { score: byScore[0], value: byValue[0], balance: byBalance[0] } };
  }, [points, width, measure]);

  const indexOf = (slug: string) => points.findIndex((p) => p.slug === slug);
  const quadrant = (p: ValuePoint) => quadrantOf(p, L.mv, L.ms);
  const hrefOf = (p: ValuePoint) => `/reviews/${p.slug}`;

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    pointerType.current = e.pointerType;
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let best: number | null = null;
    let bestD = 30;
    L.pos.forEach(({ cx, cy }, i) => {
      const d = Math.hypot(cx - mx, cy - my);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive(best);
  }

  const a = active !== null ? points[active] : null;
  const ap = active !== null ? L.pos[active] : null;
  const cardW = 248;
  const cardLeft = ap ? (ap.cx + 18 + cardW > width ? Math.max(0, ap.cx - 18 - cardW) : ap.cx + 18) : 0;
  const cardTop = ap ? Math.min(Math.max(0, ap.cy - 36), L.H - 168) : 0;

  const stats = [
    { k: "Highest score", p: L.highlights.score, v: `${L.highlights.score.score}` },
    { k: "Best value", p: L.highlights.value, v: `${L.highlights.value.value}` },
    { k: "Best balance", p: L.highlights.balance, v: `${L.highlights.balance.score} · ${L.highlights.balance.value}` },
  ];

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex flex-col gap-4 border-b border-border px-5 pt-5 pb-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <figcaption id={titleId} className="font-display text-[19px] leading-6 font-semibold text-ink-900">
            Value map
          </figcaption>
          <p className="mt-1 max-w-[56ch] font-ui text-[13px] leading-5 text-ink-600">
            Verdict Score against value for money for {points.length} products. Dashed lines mark the category median, so the shaded top-right quadrant beats the median on both.
          </p>
        </div>
        <ul className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 font-ui text-[12px] text-ink-600" aria-label="Legend">
          <li className="inline-flex items-center gap-1.5">
            <svg width="12" height="12" aria-hidden>
              <circle cx="6" cy="6" r="5" fill={BLUE} />
            </svg>
            Top pick
          </li>
          <li className="inline-flex items-center gap-1.5">
            <svg width="12" height="12" aria-hidden>
              <circle cx="6" cy="6" r="4.5" fill="#fff" stroke={BLUE} strokeWidth="2" />
            </svg>
            Also reviewed
          </li>
          <li className="inline-flex items-center gap-1.5">
            <svg width="18" height="12" aria-hidden>
              <line x1="0" y1="6" x2="18" y2="6" stroke={MEDIAN} strokeDasharray="4 3" />
            </svg>
            Category median
          </li>
        </ul>
      </div>

      {/* Highlights */}
      <ul className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <li key={s.k}>
            <a
              href={hrefOf(s.p)}
              onMouseEnter={() => setActive(indexOf(s.p.slug))}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(indexOf(s.p.slug))}
              onBlur={() => setActive(null)}
              className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-subtle sm:px-6"
            >
              <Logo name={s.p.name} logo={s.p.logo} className="h-8 w-8 shrink-0 rounded-md border border-border bg-white" />
              <span className="min-w-0 flex-1">
                <span className="block font-ui text-[11px] font-semibold tracking-[0.06em] text-ink-500 uppercase">{s.k}</span>
                <span className="block truncate font-ui text-[14px] font-semibold text-ink-900 group-hover:text-blue-500">{s.p.name}</span>
              </span>
              <span className="font-display text-[17px] font-semibold text-ink-900 tabular">{s.v}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="px-2 pt-4 pb-1 sm:px-4">
        <div ref={wrapRef} className="relative">
        <svg
          width={width}
          height={L.H}
          role="group"
          aria-labelledby={titleId}
          className="block max-w-full touch-manipulation font-ui"
          onPointerMove={onPointerMove}
          onPointerLeave={() => pointerType.current === "mouse" && setActive(null)}
        >
          {/* Shaded "best all-round" quadrant */}
          <rect x={L.sx(L.mv)} y={L.M.top} width={L.M.left + L.iw - L.sx(L.mv)} height={L.sy(L.ms) - L.M.top} fill="#F3F7FF" />

          {/* Grid */}
          {L.xt.map((t) => (
            <line key={`gx${t}`} x1={L.sx(t)} x2={L.sx(t)} y1={L.M.top} y2={L.M.top + L.ih} stroke={GRID} />
          ))}
          {L.yt.map((t) => (
            <line key={`gy${t}`} x1={L.M.left} x2={L.M.left + L.iw} y1={L.sy(t)} y2={L.sy(t)} stroke={GRID} />
          ))}
          <line x1={L.M.left} x2={L.M.left + L.iw} y1={L.M.top + L.ih} y2={L.M.top + L.ih} stroke={AXIS} />
          <line x1={L.M.left} x2={L.M.left} y1={L.M.top} y2={L.M.top + L.ih} stroke={AXIS} />

          {/* Tick labels */}
          {L.xt.map((t) => (
            <text key={`tx${t}`} x={L.sx(t)} y={L.M.top + L.ih + 18} textAnchor="middle" fontSize="12" fill={TICK} className="tabular">
              {t}
            </text>
          ))}
          {L.yt.map((t) => (
            <text key={`ty${t}`} x={L.M.left - 10} y={L.sy(t) + 4} textAnchor="end" fontSize="12" fill={TICK} className="tabular">
              {t}
            </text>
          ))}
          <text x={L.M.left + L.iw / 2} y={L.H - 8} textAnchor="middle" fontSize="12" fontWeight="600" fill="#3F3F45">
            Value for money →
          </text>
          <text transform={`translate(12 ${L.M.top + L.ih / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fontWeight="600" fill="#3F3F45">
            Verdict Score →
          </text>

          {/* Medians */}
          <line x1={L.sx(L.mv)} x2={L.sx(L.mv)} y1={L.M.top} y2={L.M.top + L.ih} stroke={MEDIAN} strokeDasharray="4 4" />
          <line x1={L.M.left} x2={L.M.left + L.iw} y1={L.sy(L.ms)} y2={L.sy(L.ms)} stroke={MEDIAN} strokeDasharray="4 4" />

          {/* Quadrant names */}
          {L.quads.map((q) => (
            <text key={q.text} x={q.x} y={q.y + 11} textAnchor={q.anchor} fontSize="10.5" fontWeight="600" letterSpacing="0.07em" fill={q.text === "Best all-round" ? "#0852D0" : "#8E8E96"}>
              {q.text.toUpperCase()}
            </text>
          ))}

          {/* Crosshair for the active point */}
          {a && ap ? (
            <g aria-hidden>
              <line x1={ap.cx} x2={ap.cx} y1={ap.cy + R} y2={L.M.top + L.ih} stroke={BLUE} strokeOpacity="0.45" />
              <line x1={L.M.left} x2={ap.cx - R} y1={ap.cy} y2={ap.cy} stroke={BLUE} strokeOpacity="0.45" />
              <rect x={ap.cx - 15} y={L.M.top + L.ih + 4} width="30" height="20" rx="4" fill="#1D1D1F" />
              <text x={ap.cx} y={L.M.top + L.ih + 18} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff" className="tabular">
                {a.value}
              </text>
              <rect x={L.M.left - 36} y={ap.cy - 10} width="30" height="20" rx="4" fill="#1D1D1F" />
              <text x={L.M.left - 21} y={ap.cy + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff" className="tabular">
                {a.score}
              </text>
            </g>
          ) : null}

          {/* Leader lines */}
          {points.map((p, i) => {
            const lb = L.labels[i];
            if (!lb?.leader) return null;
            const { cx, cy } = L.pos[i];
            const tx = Math.min(Math.max(cx, lb.x), lb.x + lb.w);
            const ty = Math.min(Math.max(cy, lb.y + 2), lb.y + lb.h - 2);
            const ang = Math.atan2(ty - cy, tx - cx);
            return (
              <line
                key={`ld${p.slug}`}
                x1={cx + Math.cos(ang) * (R + 2)}
                y1={cy + Math.sin(ang) * (R + 2)}
                x2={tx}
                y2={ty}
                stroke="#B9BCC6"
                strokeOpacity={active === null || active === i ? 1 : 0.3}
              />
            );
          })}

          {/* Points: each is a link to the review */}
          {points.map((p, i) => {
            const { cx, cy } = L.pos[i];
            const on = active === i;
            const dim = active !== null && !on;
            return (
              <a
                key={p.slug}
                href={hrefOf(p)}
                aria-label={`${p.name}: Verdict Score ${p.score}, value for money ${p.value}. ${quadrant(p)}${p.pick ? `. Top pick: ${p.pick}` : ""}. Read the review.`}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onPointerDown={(e) => {
                  pointerType.current = e.pointerType;
                }}
                onClick={(e) => {
                  e.preventDefault();
                  // Touch: first tap shows the card, second tap opens the review.
                  if (pointerType.current !== "mouse" && active !== i) {
                    setActive(i);
                    return;
                  }
                  router.push(hrefOf(p));
                }}
                className="cursor-pointer outline-none focus-visible:[&>circle:last-child]:stroke-[#1D1D1F]"
              >
                <circle cx={cx} cy={cy} r={16} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={on ? R + 2.5 : R}
                  fill={p.pick ? BLUE : "#fff"}
                  stroke={p.pick ? "#fff" : BLUE}
                  strokeWidth={2}
                  opacity={dim ? 0.3 : 1}
                  style={{ transition: "r 140ms ease, opacity 140ms ease" }}
                />
                {p.pick ? <circle cx={cx} cy={cy} r={(on ? R + 2.5 : R) + 2} fill="none" stroke={on ? BLUE : "transparent"} strokeWidth={1.5} /> : <circle cx={cx} cy={cy} r={on ? R + 4.5 : R + 2} fill="none" stroke="transparent" strokeWidth={1.5} />}
              </a>
            );
          })}

          {/* Direct labels (white halo keeps them legible over grid and tint) */}
          {points.map((p, i) => {
            const lb = L.labels[i];
            if (!lb) return null;
            const dim = active !== null && active !== i;
            return (
              <text
                key={`lb${p.slug}`}
                x={lb.x + 1}
                y={lb.y + 12}
                fontSize="12"
                fontWeight={p.pick ? 600 : 500}
                fill={p.pick ? "#1D1D1F" : "#55555C"}
                stroke="#fff"
                strokeWidth={3}
                paintOrder="stroke"
                opacity={dim ? 0.25 : 1}
                aria-hidden
                style={{ transition: "opacity 140ms ease", pointerEvents: "none" }}
              >
                {p.label}
              </text>
            );
          })}
        </svg>

        {/* Hover / focus card */}
        {a && ap ? (
          <div aria-hidden className="pointer-events-none absolute z-10 rounded-lg border border-border bg-white p-3 shadow-lg" style={{ left: cardLeft, top: cardTop, width: cardW }}>
            <div className="flex items-start gap-2.5">
              <Logo name={a.name} logo={a.logo} className="h-9 w-9 shrink-0 rounded-md border border-border bg-white" />
              <div className="min-w-0">
                <p className="truncate font-ui text-[14px] leading-5 font-semibold text-ink-900">{a.name}</p>
                <p className="line-clamp-2 font-ui text-[11px] leading-4 font-semibold text-green-700">{a.pick ?? quadrant(a)}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-md bg-surface-subtle px-2.5 py-1.5">
                <p className="font-display text-[20px] leading-6 font-semibold text-ink-900 tabular">{a.score}</p>
                <p className="font-ui text-[11px] text-ink-500">Verdict Score</p>
              </div>
              <div className="rounded-md bg-surface-subtle px-2.5 py-1.5">
                <p className="font-display text-[20px] leading-6 font-semibold text-ink-900 tabular">{a.value}</p>
                <p className="font-ui text-[11px] text-ink-500">Value for money</p>
              </div>
            </div>
            <p className="mt-2.5 flex items-center justify-between font-ui text-[12px]">
              <span className="text-ink-600">{quadrant(a)}</span>
              <span className="font-semibold text-blue-500">{usingKeyboard.current ? "Press Enter for review →" : pointerType.current === "mouse" ? "Click for review →" : "Tap again for review →"}</span>
            </p>
          </div>
        ) : null}
        </div>
      </div>

      <div className="border-t border-border px-5 py-3 sm:px-6">
        <details>
          <summary className="cursor-pointer font-ui text-[13px] font-semibold text-blue-500">View data table</summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[460px] font-ui text-[13px] tabular">
              <thead>
                <tr className="border-b border-border text-left text-ink-500">
                  <th className="py-2 pr-3 font-semibold">Product</th>
                  <th className="py-2 pr-3 text-right font-semibold">Verdict Score</th>
                  <th className="py-2 pr-3 text-right font-semibold">Value for money</th>
                  <th className="py-2 font-semibold">Position</th>
                </tr>
              </thead>
              <tbody>
                {[...points]
                  .sort((x, y) => y.score - x.score || y.value - x.value)
                  .map((p) => (
                    <tr key={p.slug} className="border-b border-border last:border-0 hover:bg-surface-subtle" onMouseEnter={() => setActive(indexOf(p.slug))} onMouseLeave={() => setActive(null)}>
                      <td className="py-2 pr-3">
                        <a href={hrefOf(p)} className="font-semibold text-ink-900 hover:text-blue-500">
                          {p.name}
                        </a>
                      </td>
                      <td className="py-2 pr-3 text-right">{p.score}</td>
                      <td className="py-2 pr-3 text-right">{p.value}</td>
                      <td className="py-2 text-ink-600">{quadrant(p)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className="mt-2 font-ui text-[12px] text-ink-500">
          Source: GetStackVerdict methodology v1.0, November 2026. Medians: value {Math.round(L.mv)}, Verdict Score {Math.round(L.ms)}. Hover, tap or tab to a point for details.
        </p>
      </div>
    </figure>
  );
}
