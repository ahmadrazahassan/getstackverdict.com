"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** True when the current path is `href` or sits under any of the given prefixes. */
export function useIsActive(prefixes: string[]) {
  const pathname = usePathname() ?? "";
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Shared look for primary nav items: full-height hit area, ink text, blue underline on hover/active. */
export const navItemClass = (active: boolean) =>
  cn(
    "group relative inline-flex h-full items-center gap-1.5 px-3.5 font-ui text-[15px] font-medium transition-colors focus-visible:outline-offset-[-4px]",
    active ? "text-ink-900" : "text-ink-600 hover:text-ink-900",
  );

export function NavUnderline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-3.5 bottom-0 h-[2px] origin-left bg-blue-500 transition-transform duration-200 ease-out",
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
      )}
    />
  );
}

export function NavLink({ href, match = [], children }: { href: string; match?: string[]; children: React.ReactNode }) {
  const active = useIsActive([href, ...match]);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={navItemClass(active)}>
      {children}
      <NavUnderline active={active} />
    </Link>
  );
}
