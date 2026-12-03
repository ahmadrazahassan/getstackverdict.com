"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDown, Check } from "@/components/icons";
import { MARKETS, readMarketCookie, writeMarketCookie } from "@/lib/market-shared";
import type { MarketCode } from "@/lib/types";
import { cn } from "@/lib/cn";
import { CountryFlag } from "@/components/brand/country-flag";

export function MarketSwitcher({ tone = "light", placement }: { tone?: "light" | "dark"; placement?: "up" | "down" }) {
  const opensUp = (placement ?? (tone === "dark" ? "up" : "down")) === "up";
  const [market, setMarket] = useState<MarketCode>("US");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => setMarket(readMarketCookie()), []);
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function choose(m: MarketCode) {
    writeMarketCookie(m);
    setMarket(m);
    setOpen(false);
    router.refresh();
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-sm px-2 font-ui text-[13px] font-medium transition-colors",
          tone === "dark" ? "text-white/85 hover:bg-white/10" : "text-ink-700 hover:bg-surface-subtle",
        )}
      >
        <CountryFlag code={market} height={11} />
        <span className="sr-only">Market: </span>
        {MARKETS[market].label}
        <CaretDown size={12} aria-hidden />
      </button>
      {open ? (
        <ul role="listbox" aria-label="Choose your market" className={cn("absolute z-50 mt-1 w-56 rounded-lg border border-border bg-white p-1 shadow-lg", opensUp ? "bottom-full mb-1" : "top-full right-0")}>
          {(Object.keys(MARKETS) as MarketCode[]).map((m) => (
            <li key={m} role="option" aria-selected={m === market}>
              <button type="button" onClick={() => choose(m)} className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left font-ui text-[14px] text-ink-900 hover:bg-surface-subtle">
                <span className="flex items-start gap-2.5">
                  <CountryFlag code={m} height={14} className="mt-[3px]" />
                  <span>
                    <span className="block font-semibold">{MARKETS[m].name}</span>
                    <span className="block text-[12px] text-ink-500">Prices in {MARKETS[m].currency}</span>
                  </span>
                </span>
                {m === market ? <Check size={16} className="text-blue-500" aria-hidden /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
