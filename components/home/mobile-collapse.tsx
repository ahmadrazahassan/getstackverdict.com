"use client";

import { useState } from "react";
import { CaretDown } from "@/components/icons";
import { cn } from "@/lib/cn";

/**
 * Keeps long homepage lists short on phones. Mark the items to tuck away with MOBILE_EXTRA
 * (from ./mobile-extra); tablets and desktops always show everything, and the button only exists on phones.
 */

export function MobileCollapse({ more, less = "Show fewer", children, className }: { more: string; less?: string; children: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div data-collapsed={open ? undefined : ""} className={cn("group/mc", className)}>
      {children}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-md border border-border-strong bg-white px-4 py-3 font-ui text-[14px] font-semibold text-blue-500 hover:bg-surface-subtle sm:hidden"
      >
        {open ? less : more}
        <CaretDown size={14} className={cn("transition-transform", open && "rotate-180")} aria-hidden />
      </button>
    </div>
  );
}
