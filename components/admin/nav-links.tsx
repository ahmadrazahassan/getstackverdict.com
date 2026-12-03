"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatCircleText, Gauge, Plus, UploadSimple } from "@/components/icons";

const LINKS = [
  { href: "/admin", label: "Overview", Icon: Gauge },
  { href: "/admin/reviews", label: "Reviews", Icon: ChatCircleText },
  { href: "/admin/reviews/new", label: "Add review", Icon: Plus },
  { href: "/admin/reviews/import", label: "Bulk import", Icon: UploadSimple },
];

export function AdminNavLinks() {
  const path = usePathname();
  return (
    <nav aria-label="Admin">
      <p className="mb-2 hidden px-2 font-ui text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase lg:block">Manage</p>
      <ul className="flex gap-1 lg:flex-col">
        {LINKS.map(({ href, label, Icon }) => {
          const on = path === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex h-9 items-center gap-2.5 rounded-md px-3 font-ui text-[13px] font-semibold whitespace-nowrap transition-colors ${on ? "bg-white text-ink-900" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={16} weight={on ? "bold" : "regular"} aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
