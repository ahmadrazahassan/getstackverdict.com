"use client";

import Link from "next/link";
import { useState } from "react";
import { CaretDown } from "@/components/icons";
import { cn } from "@/lib/cn";

export interface LeaderboardRow {
  slug: string;
  name: string;
  initials: string;
  logo?: string;
  score: number;
  label?: string;
  criteria: { label: string; score: number }[];
  ctaHref: string;
  ctaLabel: string;
}

export function Leaderboard({ rows, initialCount = 6 }: { rows: LeaderboardRow[]; initialCount?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? rows : rows.slice(0, initialCount);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white">
      <div className="hidden grid-cols-[1.2fr_1.4fr_180px] gap-6 border-b border-border bg-surface-subtle px-5 py-3 font-ui text-[13px] font-semibold text-ink-700 md:grid">
        <span>Software</span>
        <span>Verdict Score</span>
        <span className="text-right">Vendor site</span>
      </div>
      <ol>
        {visible.map((r, i) => {
          const expanded = open === r.slug;
          return (
            <li key={r.slug} className="border-b border-border last:border-b-0">
              <div className="grid items-center gap-3 px-4 py-4 sm:px-5 md:grid-cols-[1.2fr_1.4fr_180px] md:gap-6">
                <div className="flex items-center gap-3">
                  <span className="w-6 font-display text-[15px] font-semibold text-ink-400 tabular">{i + 1}</span>
                  {r.logo ? (
                    <span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.logo} alt="" loading="lazy" className="h-full w-full object-contain p-1.5" />
                    </span>
                  ) : (
                    <span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle font-display text-[14px] font-bold text-ink-900">
                      {r.initials}
                    </span>
                  )}
                  <Link href={`/reviews/${r.slug}`} className="font-ui text-[15px] font-semibold text-blue-500 hover:text-blue-600">
                    {r.name}
                  </Link>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : r.slug)}
                    aria-expanded={expanded}
                    aria-controls={`lb-${r.slug}`}
                    className="flex w-full items-center gap-3 text-left"
                  >
                    <span className="relative h-2 flex-1 overflow-hidden rounded-xs bg-border">
                      <span className="score-fill absolute inset-y-0 left-0 rounded-xs bg-gradient-to-r from-blue-200 to-blue-500" style={{ width: `${r.score}%` }} />
                    </span>
                    <span className="font-display text-[17px] font-semibold text-ink-900 tabular">
                      {r.score}
                      <span className="font-ui text-[12px] font-medium text-ink-500">/100</span>
                    </span>
                    <CaretDown size={15} className={cn("text-ink-500 transition-transform", expanded && "rotate-180")} aria-hidden />
                    <span className="sr-only">{expanded ? "Hide" : "Show"} score breakdown</span>
                  </button>
                  {r.label ? <p className="mt-1 font-ui text-[12px] text-ink-500">{r.label}</p> : null}
                </div>
                <div className="md:text-right">
                  <a href={r.ctaHref} target="_blank" rel="sponsored noopener" className="btn btn-primary btn-sm">
                    <span>{r.ctaLabel}</span>
                  </a>
                </div>
              </div>
              {expanded ? (
                <div id={`lb-${r.slug}`} className="grid gap-x-8 gap-y-2 border-t border-dashed border-border bg-surface-subtle/60 px-5 py-4 sm:grid-cols-2 lg:grid-cols-3">
                  {r.criteria.map((c) => (
                    <div key={c.label} className="flex items-center gap-3">
                      <span className="w-40 shrink-0 font-ui text-[13px] text-ink-700">{c.label}</span>
                      <span className="relative h-1.5 flex-1 overflow-hidden rounded-xs bg-border">
                        <span className="absolute inset-y-0 left-0 rounded-xs bg-blue-500" style={{ width: `${c.score}%` }} />
                      </span>
                      <span className="w-7 text-right font-ui text-[12px] font-semibold tabular">{c.score}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      {rows.length > initialCount ? (
        <button type="button" onClick={() => setShowAll((s) => !s)} className="flex w-full items-center justify-center gap-2 border-t border-border bg-surface-subtle py-3 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
          {showAll ? "Show fewer products" : `See all ${rows.length} products`}
          <CaretDown size={14} className={cn("transition-transform", showAll && "rotate-180")} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
