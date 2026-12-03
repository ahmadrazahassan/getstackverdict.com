import Link from "next/link";
import { cn } from "@/lib/cn";
import { pricingHref } from "@/lib/pricing-href";

export function ProductSubnav({ slug, active, compareHref }: { slug: string; active: "overview" | "pricing" | "alternatives"; compareHref: string }) {
  const tabs = [
    { key: "overview", label: "Overview", href: `/reviews/${slug}` },
    { key: "pricing", label: "Pricing", href: pricingHref(slug) },
    { key: "alternatives", label: "Alternatives", href: `/reviews/${slug}/alternatives` },
    { key: "compare", label: "Compare", href: compareHref },
  ];
  return (
    <nav aria-label="Review sections" className="scrollbar-none -mb-px flex gap-6 overflow-x-auto">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={t.href}
          aria-current={t.key === active ? "page" : undefined}
          className={cn(
            "inline-flex h-12 shrink-0 items-center border-b-2 font-ui text-[15px] font-medium transition-colors",
            t.key === active ? "border-blue-500 text-ink-900" : "border-transparent text-ink-600 hover:text-blue-500",
          )}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
