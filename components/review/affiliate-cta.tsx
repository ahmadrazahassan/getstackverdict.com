import { ArrowUpRight, LockKey } from "@/components/icons";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

export type Placement =
  | "listing_card"
  | "hero"
  | "sticky_rail"
  | "mobile_bar"
  | "award_block"
  | "leaderboard"
  | "compare_table"
  | "pricing_card"
  | "top_picks"
  | "verdict"
  | "alternatives"
  | "shortlist";

const defaultLabels = { demo: "Get a Demo", trial: "Try It Free", pricing: "Get Pricing", visit: "Visit Website" } as const;

export function ctaLabel(product: Product): string {
  return product.cta.label ?? defaultLabels[product.cta.kind];
}

function vendorName(product: Product) {
  return product.vendor.split(" (")[0];
}

/**
 * Outbound CTA. Always routes through /go/[slug] so every click is logged with its placement
 * and the right market link (affiliate or plain) is chosen server-side.
 */
export function AffiliateCTA({
  product,
  placement,
  size = "md",
  variant = "primary",
  showCaption = true,
  fullWidth = false,
  className,
}: {
  product: Product;
  placement: Placement;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "blue";
  showCaption?: boolean;
  fullWidth?: boolean;
  className?: string;
}) {
  const label = ctaLabel(product);
  return (
    <div className={cn("flex flex-col", fullWidth ? "w-full" : "items-start", className)}>
      <a
        href={`/go/${product.slug}?p=${placement}`}
        target="_blank"
        rel="sponsored noopener"
        className={buttonClasses(variant, size, fullWidth ? "w-full" : undefined)}
        data-placement={placement}
      >
        <span>{label}</span>
        <span className="btn-icon-trailing inline-flex">
          <ArrowUpRight size={size === "sm" ? 14 : 16} weight="bold" aria-hidden />
        </span>
        <span className="sr-only">(opens {vendorName(product)}&apos;s website in a new tab)</span>
      </a>
      {showCaption ? (
        <span className={cn("mt-1.5 inline-flex items-center gap-1 font-ui text-[11px] text-ink-500", fullWidth && "justify-center")}>
          <LockKey size={11} aria-hidden /> On {vendorName(product)}&apos;s website
        </span>
      ) : null}
    </div>
  );
}
