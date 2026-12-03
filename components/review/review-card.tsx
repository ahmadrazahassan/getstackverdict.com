import Link from "next/link";
import { CountryFlag } from "@/components/brand/country-flag";
import { Flag, SealCheck, Star } from "@/components/icons";
import type { PublicReview } from "@/lib/reviews/public";
import { RATING_LABELS } from "@/lib/reviews/schema";

/* Shared by the server-rendered summary and the client-side review list (no hooks, no server-only imports). */

const VERIFIED: Record<string, string> = { work_email: "Verified work email", linkedin: "Verified via LinkedIn", evidence: "Verified proof of use" };
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }} aria-hidden>
            <Star size={size} weight="fill" className="absolute inset-0 text-border-strong" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} weight="fill" className="text-star" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function initials(name: string) {
  const parts = name.replace(/[^\p{L}\p{N}\s]/gu, "").trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}

export function ReviewCard({ r }: { r: PublicReview }) {
  const name = r.reviewerName?.trim() || "Anonymous reviewer";
  const meta = [r.companySize ? `${r.companySize} employees` : null, r.industry, r.usage ? `Used ${r.usage}` : null].filter(Boolean).join(" · ");
  const sub = Object.entries(r.ratings).filter(([k]) => k in RATING_LABELS);
  return (
    <article className="rounded-lg border border-border bg-white p-5 md:p-6">
      <div className="flex items-start gap-3">
        <span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-50 font-display text-[15px] font-semibold text-blue-600">
          {initials(name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-ui text-[15px] font-semibold text-ink-900">{name}</span>
            {r.country ? <CountryFlag code={r.country} height={11} /> : null}
          </p>
          {r.reviewerTitle ? <p className="font-ui text-[13px] text-ink-600">{r.reviewerTitle}</p> : null}
          {meta ? <p className="font-ui text-[12px] text-ink-500">{meta}</p> : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <Stars value={r.overall} />
          <span className="font-ui text-[14px] font-semibold text-ink-900 tabular">{r.overall.toFixed(1)}</span>
        </span>
        {r.date ? <time className="font-ui text-[12px] text-ink-500">{dateFmt.format(new Date(r.date))}</time> : null}
      </div>
      <h3 className="mt-2 font-display text-[18px] leading-6 font-semibold text-ink-900">{r.title}</h3>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <p className="font-ui text-[12px] font-semibold tracking-[0.04em] text-green-800 uppercase">Pros</p>
          <p className="mt-1 font-body text-[15px] leading-6 whitespace-pre-line text-ink-700">{r.pros}</p>
        </div>
        <div>
          <p className="font-ui text-[12px] font-semibold tracking-[0.04em] text-[#9E2A2A] uppercase">Cons</p>
          <p className="mt-1 font-body text-[15px] leading-6 whitespace-pre-line text-ink-700">{r.cons}</p>
        </div>
      </div>
      {r.body ? <p className="mt-4 font-body text-[15px] leading-6 whitespace-pre-line text-ink-700">{r.body}</p> : null}
      {sub.length ? (
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-ui text-[12px] text-ink-600">
          {sub.map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5">
              <dt>{RATING_LABELS[k as keyof typeof RATING_LABELS]}</dt>
              <dd className="font-semibold text-ink-900 tabular">{Number(v).toFixed(1)}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border pt-3 font-ui text-[12px] text-ink-500">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {VERIFIED[r.verification] ? (
            <span className="inline-flex items-center gap-1 font-semibold text-green-800">
              <SealCheck size={13} aria-hidden /> {VERIFIED[r.verification]}
            </span>
          ) : null}
          {r.incentive ? <span className="font-semibold text-ink-700">Reviewer received an incentive</span> : null}
        </span>
        <Link href={`/contact?topic=review&ref=${r.id}`} rel="nofollow" className="inline-flex items-center gap-1 text-ink-500 hover:text-blue-500">
          <Flag size={12} aria-hidden /> Report
        </Link>
      </div>
    </article>
  );
}
