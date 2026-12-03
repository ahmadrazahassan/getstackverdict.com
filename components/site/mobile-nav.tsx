"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ArrowRight, List, ShieldCheck, X } from "@/components/icons";
import { CategoryIcon } from "./category-icon";
import { MarketSwitcher } from "./market-switcher";
import type { MenuGroup } from "./mega-menu";
import { CountryFlag } from "@/components/brand/country-flag";

const primary = [
  { href: "/compare", label: "Compare software" },
  { href: "/guides", label: "Guides" },
  { href: "/ca/accounting-software", label: "Canada" },
];

const company = [
  { href: "/write-a-review", label: "Write a review" },
  { href: "/methodology", label: "How we rate software" },
  { href: "/review-guidelines", label: "Review guidelines" },
  { href: "/how-we-make-money", label: "How we make money" },
  { href: "/for-vendors", label: "For vendors" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-900 hover:bg-surface-subtle"
        aria-label="Open menu"
        aria-expanded={open}
      >
        <List size={24} aria-hidden />
      </button>
      {open ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-white" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
            <Link href="/" aria-label="GetStackVerdict home" onClick={() => setOpen(false)}>
              <Logo size="sm" />
            </Link>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-900 hover:bg-surface-subtle" aria-label="Close menu">
              <X size={22} aria-hidden />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 pb-6" aria-label="Mobile">
            <ul className="border-b border-border py-2">
              {primary.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center justify-between rounded-md px-2 py-3.5 font-display text-[19px] font-semibold tracking-[-0.01em] text-ink-900 active:bg-surface-subtle">
                    <span className="inline-flex items-center gap-2.5">
                      {l.href.startsWith("/ca/") ? <CountryFlag code="CA" height={13} /> : null}
                      {l.label}
                    </span>
                    <ArrowRight size={18} className="text-ink-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            {groups.map((g) => (
              <div key={g.label} className="border-b border-border py-4">
                <p className="eyebrow mb-1 px-2 text-ink-500">{g.label}</p>
                <ul>
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center gap-3 rounded-md px-2 py-2.5 font-ui text-[16px] font-medium text-ink-900 active:bg-surface-subtle">
                        <CategoryIcon name={item.icon} size={21} className="text-ink-600" />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <ul className="py-4">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block rounded-md px-2 py-2 font-ui text-[15px] text-ink-700 active:bg-surface-subtle">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between rounded-lg border border-border bg-surface-subtle px-3 py-2">
              <span className="font-ui text-[14px] font-medium text-ink-700">Show prices for</span>
              <MarketSwitcher placement="up" />
            </div>
            <p className="mt-4 inline-flex items-center gap-2 px-2 font-ui text-[13px] text-ink-600">
              <ShieldCheck size={15} weight="fill" className="text-green-700" aria-hidden /> Rankings are never for sale
            </p>
          </nav>

          <div className="shrink-0 border-t border-border p-4">
            <Link href="/shortlist" className="btn btn-primary btn-lg w-full">
              <span>Get my shortlist</span>
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
