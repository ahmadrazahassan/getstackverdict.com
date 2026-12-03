import { cn } from "@/lib/cn";

/*
 * GetStackVerdict brand mark: "the Verdict V".
 * Two flat-cut planes form a check (the verdict). The short arm (brand green) is laid
 * over the long arm (brand blue), and the keystone where they overlap is solid ink, so
 * the mark reads as stacked layers (the stack) as well as a check. Pure geometry on a
 * 48-unit grid: flat horizontal terminals, parallel 9-unit arms, no gradients.
 */

const SHORT = "M4 19h9l15.5 22h-9z";
const LONG = "M19.5 41h9L44 7h-9z";
const KEYSTONE = "M19.5 41h9l-5.46-7.76z";

type MarkTone = "color" | "onDark" | "mono";

export function LogoMark({ tone = "color", className, title }: { tone?: MarkTone; className?: string; title?: string }) {
  const fills =
    tone === "onDark"
      ? { short: "#5DE372", long: "#FFFFFF", key: "#0A65FC" }
      : tone === "mono"
        ? { short: "currentColor", long: "currentColor", key: "currentColor" }
        : { short: "#5DE372", long: "#0A65FC", key: "#1D1D1F" };
  return (
    <svg viewBox="0 0 48 48" className={cn("h-8 w-8 shrink-0", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} focusable="false">
      {title ? <title>{title}</title> : null}
      <path d={LONG} fill={fills.long} />
      <path d={SHORT} fill={fills.short} opacity={tone === "mono" ? 0.55 : 1} />
      <path d={KEYSTONE} fill={fills.key} />
    </svg>
  );
}

/** App-icon version: the mark on an ink tile (favicon, avatars, social). */
export function LogoTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-10 w-10 shrink-0", className)} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="#1D1D1F" />
      <g transform="translate(6.5 6.5) scale(0.73)">
        <path d={LONG} fill="#FFFFFF" />
        <path d={SHORT} fill="#5DE372" />
        <path d={KEYSTONE} fill="#0A65FC" />
      </g>
    </svg>
  );
}

const sizes = {
  sm: { mark: "h-7 w-7", word: "text-[19px]", gap: "gap-2" },
  md: { mark: "h-[34px] w-[34px]", word: "text-[23px]", gap: "gap-2.5" },
  lg: { mark: "h-11 w-11", word: "text-[30px]", gap: "gap-3" },
} as const;

/** Primary lockup: mark + single-colour wordmark (Outfit Semibold, tight tracking). */
export function Logo({ onDark = false, size = "md", className }: { onDark?: boolean; size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex items-center", s.gap, className)}>
      <LogoMark tone={onDark ? "onDark" : "color"} className={s.mark} />
      <span className={cn("font-display leading-none font-semibold tracking-[-0.035em]", s.word, onDark ? "text-white" : "text-ink-900")}>GetStackVerdict</span>
    </span>
  );
}
