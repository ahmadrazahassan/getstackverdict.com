import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { MapPin, SealCheck, ShieldCheck } from "@/components/icons";
import { site } from "@/lib/site";

type Tone = "neutral" | "blue" | "green" | "outline";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-subtle text-ink-700 border-border",
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  green: "bg-green-50 text-green-700 border-green-200",
  outline: "bg-white text-ink-700 border-border-strong",
};

export function Badge({ tone = "neutral", icon, children, className }: { tone?: Tone; icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-sm border px-2 font-ui text-[12px] leading-none font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function AwardBadge({ label, year = site.editorialYear }: { label?: string; year?: number }) {
  return (
    <Badge tone="green" icon={<ShieldCheck size={14} weight="bold" aria-hidden />}>
      {label ?? `${site.awardName} ${year}`}
    </Badge>
  );
}

export function CanadaBadge() {
  return (
    <Badge tone="outline" icon={<MapPin size={13} aria-hidden />}>
      Available in Canada
    </Badge>
  );
}

export function VerifiedPriceBadge({ date }: { date: string }) {
  return (
    <Badge tone="blue" icon={<SealCheck size={13} aria-hidden />}>
      Price checked {date}
    </Badge>
  );
}
