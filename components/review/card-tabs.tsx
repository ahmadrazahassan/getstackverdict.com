"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function CardTabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div>
      <div role="tablist" aria-label="Product details" className="scrollbar-none flex gap-5 overflow-x-auto border-b border-border">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setActive((a) => (a + 1) % tabs.length);
              if (e.key === "ArrowLeft") setActive((a) => (a - 1 + tabs.length) % tabs.length);
            }}
            className={cn(
              "relative -mb-px h-10 shrink-0 border-b-2 font-ui text-[14px] font-medium transition-colors",
              active === i ? "border-blue-500 text-ink-900" : "border-transparent text-blue-500 hover:text-blue-600",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={active !== i} className="pt-4">
          {t.content}
        </div>
      ))}
    </div>
  );
}
