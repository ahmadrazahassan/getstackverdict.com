/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/cn";
import type { MarketCode } from "@/lib/types";

/*
 * National flags drawn to each country's official specification (public/flags):
 * United States: 10:19, 13 stripes, 50 stars (Executive Order 10834 proportions).
 * Canada: 1:2, red bands a quarter of the fly each, 11-point maple leaf.
 * Each keeps its true aspect ratio at the requested height; a hairline ring keeps white edges visible.
 */
const FLAGS: Record<MarketCode, { src: string; name: string; ratio: number }> = {
  US: { src: "/flags/us.svg", name: "United States", ratio: 1.9 },
  CA: { src: "/flags/ca.svg", name: "Canada", ratio: 2 },
};

export function CountryFlag({
  code,
  height = 12,
  className,
  title,
}: {
  code: MarketCode;
  /** Pixel height; width follows the flag's official proportions. */
  height?: number;
  className?: string;
  /** Pass a label when the flag stands alone; next to a country name it stays decorative. */
  title?: string;
}) {
  const f = FLAGS[code];
  return (
    <img
      src={f.src}
      alt={title ?? ""}
      title={title}
      width={Math.round(height * f.ratio)}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn("inline-block shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(29,29,31,0.14)]", className)}
      style={{ width: Math.round(height * f.ratio), height }}
    />
  );
}

/** Flags for a product's markets, US first. */
export function MarketFlags({ markets, height = 12, className }: { markets: MarketCode[]; height?: number; className?: string }) {
  const list = (["US", "CA"] as const).filter((m) => markets.includes(m));
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-hidden>
      {list.map((m) => (
        <CountryFlag key={m} code={m} height={height} />
      ))}
    </span>
  );
}
