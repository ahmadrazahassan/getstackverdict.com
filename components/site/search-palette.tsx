"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@/components/icons";
import { cn } from "@/lib/cn";
import type { SearchItem } from "@/lib/data";

export function SearchPalette({ index, variant = "header" }: { index: SearchItem[]; variant?: "header" | "hero" | "icon" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.filter((i) => i.type === "Category").concat(index.filter((i) => i.type === "Software").slice(0, 4));
    const terms = q.split(/\s+/);
    return index
      .map((item) => {
        const hay = `${item.title} ${item.keywords}`.toLowerCase();
        const score = terms.reduce((s, t) => (hay.includes(t) ? s + (item.title.toLowerCase().startsWith(t) ? 3 : 1) : s - 5), 0);
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((r) => r.item);
  }, [index, query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        if (variant !== "header") return;
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    setQuery("");
    setActive(0);
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && results[active]) {
      router.push(results[active].href);
      close();
    }
  }

  const trigger =
    variant === "icon" ? (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-800 hover:bg-surface-subtle" aria-label="Search software and categories">
        <MagnifyingGlass size={22} aria-hidden />
      </button>
    ) : variant === "hero" ? (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-14 w-full items-center gap-3 rounded-lg border border-border-strong bg-white px-4 text-left shadow-sm transition-colors hover:border-blue-500 focus-visible:border-blue-500"
      >
        <MagnifyingGlass size={22} className="text-ink-500 group-hover:text-blue-500" aria-hidden />
        <span className="flex-1 font-ui text-[16px] text-ink-500">Search software, categories or comparisons</span>
        <span className="hidden h-9 items-center rounded-md bg-ink-900 px-4 font-ui text-[14px] font-semibold text-white sm:inline-flex">Search</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-10 w-full items-center gap-2.5 rounded-md border border-border bg-surface-subtle px-3 text-left transition-colors hover:border-border-strong hover:bg-white"
      >
        <MagnifyingGlass size={17} className="text-ink-500 group-hover:text-ink-800" aria-hidden />
        <span className="flex-1 truncate font-ui text-[14px] text-ink-500">Search software, guides…</span>
        <kbd className="hidden rounded-xs border border-border-strong bg-white px-1.5 py-px font-ui text-[11px] font-medium text-ink-500 xl:inline">⌘K</kbd>
      </button>
    );

  return (
    <>
      {trigger}
      {open ? (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink-900/50 px-3 pt-[10vh] backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div role="dialog" aria-modal="true" aria-label="Search" className="w-full max-w-[640px] overflow-hidden rounded-lg border border-border bg-white shadow-lg">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <MagnifyingGlass size={20} className="text-ink-500" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Try “Sage Intacct”, “payroll Canada” or “QuickBooks vs Xero”"
                className="h-14 flex-1 bg-transparent font-ui text-[16px] text-ink-900 outline-none placeholder:text-ink-400"
                aria-label="Search"
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `sr-${active}` : undefined}
              />
              <button type="button" onClick={close} className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-500 hover:bg-surface-subtle" aria-label="Close search">
                <X size={18} aria-hidden />
              </button>
            </div>
            <ul id="search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-8 text-center font-ui text-[14px] text-ink-500">No matches yet. Try a product name or a category like “payroll”.</li>
              ) : (
                results.map((r, i) => (
                  <li key={r.href} id={`sr-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={r.href}
                      onClick={close}
                      onMouseEnter={() => setActive(i)}
                      className={cn("flex items-center gap-3 rounded-md px-3 py-2.5", i === active ? "bg-surface-subtle" : "")}
                    >
                      <span className="w-[86px] shrink-0 eyebrow text-ink-500">{r.type}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-ui text-[15px] font-semibold text-ink-900">{r.title}</span>
                        <span className="block truncate font-ui text-[13px] text-ink-500">{r.subtitle}</span>
                      </span>
                      <ArrowRight size={16} className={cn("shrink-0 text-blue-500", i === active ? "opacity-100" : "opacity-0")} aria-hidden />
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
