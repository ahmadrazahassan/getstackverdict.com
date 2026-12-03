"use client";

import { useState } from "react";
import { MinusCircle, PlusCircle } from "@/components/icons";
import { cn } from "@/lib/cn";
import type { Topic } from "@/lib/types";

export function TopicChips({ topics }: { topics: Topic[] }) {
  const [active, setActive] = useState(0);
  const t = topics[active];
  if (!t) return null;
  return (
    <div>
      <p className="mb-3 font-ui text-[14px] font-semibold text-ink-900">Select a topic to learn more</p>
      <div role="tablist" aria-label="Topics" className="flex flex-wrap gap-2">
        {topics.map((topic, i) => (
          <button
            key={topic.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-sm border px-3 font-ui text-[14px] font-medium transition-colors",
              i === active ? "border-ink-900 bg-white text-ink-900 shadow-[0_0_0_1px_#1D1D1F]" : "border-border-strong bg-white text-ink-700 hover:border-ink-400",
            )}
          >
            {topic.sentiment === "positive" ? <PlusCircle size={16} weight="fill" className="text-green-700" aria-hidden /> : <MinusCircle size={16} weight="fill" className="text-danger" aria-hidden />}
            {topic.label}
            <span className="sr-only">({topic.sentiment === "positive" ? "strength" : "weakness"})</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-4 rounded-lg border border-border bg-white p-5">
        <p className="font-ui text-[16px] font-semibold text-ink-900">{t.label}</p>
        <p className="mt-2 font-body text-[16px] leading-7 text-ink-700">{t.detail}</p>
      </div>
    </div>
  );
}
