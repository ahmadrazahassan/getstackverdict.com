"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CaretDown } from "@/components/icons";
import { cn } from "@/lib/cn";
import { CategoryIcon } from "./category-icon";
import { NavUnderline, navItemClass, useIsActive } from "./nav-link";

export interface MenuGroup {
  label: string;
  items: { name: string; href: string; description: string; icon: string }[];
}

export function MegaMenu({ groups, comparisons, activePrefixes = [] }: { groups: MenuGroup[]; comparisons: { title: string; href: string }[]; activePrefixes?: string[] }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const active = useIsActive(activePrefixes);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 120);
  };
  const leave = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 160);
  };

  return (
    <div ref={wrapRef} onMouseEnter={enter} onMouseLeave={leave} className="static flex h-full">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mega-menu"
        onClick={() => setOpen((o) => !o)}
        className={navItemClass(active || open)}
      >
        Software
        <CaretDown size={13} weight="bold" className={cn("transition-transform duration-200", open && "rotate-180")} aria-hidden />
        <NavUnderline active={active || open} />
      </button>
      <div
        id="mega-menu"
        className={cn(
          "absolute inset-x-0 top-full border-y border-border bg-white shadow-[0_24px_48px_-24px_rgba(29,29,31,0.25)] transition-[opacity,transform] duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="container-site grid grid-cols-12 gap-8 py-8">
          <div className="col-span-9 grid grid-cols-3 gap-8">
            {groups.map((g) => (
              <div key={g.label}>
                <p className="eyebrow mb-3 text-ink-500">{g.label}</p>
                <ul className="space-y-1">
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="group flex gap-3 rounded-md p-2.5 transition-colors hover:bg-surface-subtle">
                        <CategoryIcon name={item.icon} size={22} className="mt-0.5 shrink-0 text-ink-700 group-hover:text-blue-500" />
                        <span>
                          <span className="block font-ui text-[15px] font-semibold text-ink-900 group-hover:text-blue-500">{item.name}</span>
                          <span className="mt-0.5 block font-ui text-[13px] leading-[18px] text-ink-500">{item.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="col-span-3 border-l border-border pl-8">
            <p className="eyebrow mb-3 text-ink-500">Popular comparisons</p>
            <ul className="space-y-2.5">
              {comparisons.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="link font-ui text-[14px] font-medium">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/sage" className="mt-6 block rounded-md border border-border bg-surface-subtle p-3 hover:border-blue-500">
              <span className="eyebrow block text-blue-500">Vendor guide</span>
              <span className="mt-1 block font-ui text-[14px] font-semibold text-ink-900">Every Sage product compared</span>
            </Link>
            <Link href="/categories" className="mt-4 inline-flex items-center gap-1.5 font-ui text-[14px] font-semibold text-ink-900 hover:text-blue-500">
              Browse all categories <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
