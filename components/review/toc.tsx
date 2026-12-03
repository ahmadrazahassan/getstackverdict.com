"use client";

import { useEffect, useState } from "react";
import { CaretDown } from "@/components/icons";
import { cn } from "@/lib/cn";

export interface TocItem {
  id: string;
  label: string;
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  const list = (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="border-b border-dashed border-ink-300 last:border-b-0">
          <a
            href={`#${item.id}`}
            onClick={() => setOpen(false)}
            aria-current={active === item.id ? "location" : undefined}
            className={cn(
              "relative block py-2.5 pr-2 pl-4 font-ui text-[14px] leading-5 transition-colors",
              active === item.id ? "font-semibold text-ink-900" : "text-ink-600 hover:text-blue-500",
            )}
          >
            <span className={cn("absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-[2px] transition-colors", active === item.id ? "bg-blue-500" : "bg-transparent")} />
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <nav aria-label="On this page" className="sticky top-[96px] hidden lg:block">
        <p className="mb-2 font-ui text-[15px] font-semibold text-ink-900">On this page</p>
        <div className="border-t border-dashed border-ink-300">{list}</div>
      </nav>
      <div className="mb-6 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex h-11 w-full items-center justify-between rounded-md border border-border-strong bg-white px-4 font-ui text-[14px] font-semibold text-ink-900"
        >
          On this page
          <CaretDown size={16} className={cn("transition-transform", open && "rotate-180")} aria-hidden />
        </button>
        {open ? <div className="mt-2 rounded-md border border-border bg-white px-2">{list}</div> : null}
      </div>
    </>
  );
}
