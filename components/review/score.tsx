import { cn } from "@/lib/cn";
import { overallScore, scoreLabel } from "@/lib/scoring";
import type { Product } from "@/lib/types";
import { site } from "@/lib/site";

export function ScoreBar({ score, size = "md", showLabel = false, className }: { score: number; size?: "sm" | "md" | "lg"; showLabel?: boolean; className?: string }) {
  const h = size === "sm" ? "h-1.5" : size === "lg" ? "h-2.5" : "h-2";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("relative flex-1 overflow-hidden rounded-xs bg-border", h)} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} aria-label={`${site.scoreName}: ${score} out of 100`}>
        <div className={cn("score-fill absolute inset-y-0 left-0 rounded-xs bg-gradient-to-r from-blue-200 to-blue-500")} style={{ width: `${score}%` }} />
      </div>
      <span className={cn("shrink-0 font-display font-semibold text-ink-900 tabular", size === "lg" ? "text-[22px]" : size === "sm" ? "text-[14px]" : "text-[17px]")}>
        {score}
        <span className="font-ui text-[12px] font-medium text-ink-500">/100</span>
      </span>
      {showLabel ? <span className="hidden shrink-0 font-ui text-[13px] font-medium text-ink-600 sm:inline">{scoreLabel(score)}</span> : null}
    </div>
  );
}

export function ScoreBlock({ product, className }: { product: Product; className?: string }) {
  const score = overallScore(product);
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="font-ui text-[12px] font-semibold tracking-wide text-ink-600 uppercase">{site.scoreName}</span>
        <span className="font-ui text-[12px] font-medium text-ink-500">{scoreLabel(score)}</span>
      </div>
      <ScoreBar score={score} />
    </div>
  );
}

/** We only show user ratings from real, moderated reviews. None are published yet. */
export function UserReviewsNote({ className }: { className?: string }) {
  return <p className={cn("font-ui text-[13px] text-ink-500", className)}>No verified user reviews yet</p>;
}
