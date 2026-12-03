"use client";

import Link from "next/link";
import { Check, Columns, X } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useCompare } from "./compare-context";

export function CompareCheckbox({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle, items, max } = useCompare();
  const checked = has(slug);
  const disabled = !checked && items.length >= max;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-disabled={disabled}
      onClick={() => !disabled && toggle({ slug, name })}
      title={disabled ? `You can compare up to ${max} products` : undefined}
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-sm px-1 font-ui text-[14px] font-medium transition-colors",
        checked ? "text-blue-600" : "text-blue-500 hover:text-blue-600",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex h-[18px] w-[18px] items-center justify-center rounded-xs border-[1.5px] transition-colors",
          checked ? "border-blue-500 bg-blue-500 text-white" : "border-blue-500 bg-white",
        )}
      >
        {checked ? <Check size={12} weight="bold" aria-hidden /> : null}
      </span>
      Compare
    </button>
  );
}

export function CompareTray() {
  const { items, remove, clear } = useCompare();
  if (items.length === 0) return null;
  const href = `/compare?p=${items.map((i) => i.slug).join(",")}`;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:px-6 md:pb-4" role="region" aria-label="Products selected for comparison">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-3 rounded-lg border border-border bg-white p-3 shadow-lg md:flex-row md:items-center md:justify-between md:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-2 font-ui text-[14px] font-semibold text-ink-900">
            <Columns size={18} aria-hidden /> Compare ({items.length}/4)
          </span>
          {items.map((i) => (
            <span key={i.slug} className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-border bg-surface-subtle pr-1 pl-2.5 font-ui text-[13px] font-medium text-ink-800">
              {i.name}
              <button type="button" onClick={() => remove(i.slug)} className="inline-flex h-6 w-6 items-center justify-center rounded-xs text-ink-500 hover:bg-surface-tint hover:text-ink-900" aria-label={`Remove ${i.name}`}>
                <X size={13} aria-hidden />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={clear} className="h-10 rounded-md px-3 font-ui text-[14px] font-medium text-ink-600 hover:bg-surface-subtle hover:text-ink-900">
            Clear
          </button>
          <Link href={href} aria-disabled={items.length < 2} className={cn("btn btn-blue btn-md", items.length < 2 && "pointer-events-none opacity-50")}>
            <span>{items.length < 2 ? "Add one more to compare" : `Compare ${items.length} products`}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
