/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";

const sizes = {
  sm: "h-10 w-10 text-[14px] rounded-md",
  md: "h-14 w-14 text-[18px] rounded-md",
  lg: "h-[72px] w-[72px] text-[22px] rounded-lg",
} as const;

/**
 * Product logo tile. Uses the vendor's official logo (downloaded from the vendor's own site,
 * used nominatively to identify the product). Falls back to a neutral monogram when no logo exists.
 */
export function ProductLogo({ name, logo, size = "md", className }: { name: string; logo?: string; size?: keyof typeof sizes; className?: string }) {
  if (logo) {
    return (
      <span aria-hidden="true" className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-white", sizes[size], className)}>
        <img src={logo} alt="" loading="lazy" decoding="async" className={cn("h-full w-full object-contain", size === "sm" ? "p-1.5" : "p-2")} />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center border border-border bg-surface-subtle font-display font-bold tracking-[-0.02em] text-ink-900",
        sizes[size],
        className,
      )}
    >
      {initials(name)}
      <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-[2px] bg-blue-500" />
    </span>
  );
}
