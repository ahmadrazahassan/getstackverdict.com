import type { ReactNode } from "react";
import { CaretDown } from "@/components/icons";
import { cn } from "@/lib/cn";

/** Native <details> accordion: keyboard accessible, no JS required. */
export function AccordionItem({ title, children, defaultOpen, className }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean; className?: string }) {
  return (
    <details className={cn("group border-b border-dashed border-ink-300", className)} open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-ui text-[16px] font-semibold text-ink-900 transition-colors hover:text-blue-500 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <CaretDown size={18} className="shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-5 font-body text-[16px] leading-7 text-ink-700">{children}</div>
    </details>
  );
}
