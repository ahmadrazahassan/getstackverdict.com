import Link from "next/link";
import { IllEmpty } from "@/components/brand/illustrations";
import { PencilSimple } from "@/components/icons";
import { getProductReviews } from "@/lib/reviews/public";
import { RATING_KEYS, RATING_LABELS } from "@/lib/reviews/schema";
import { Stars } from "./review-card";
import { ReviewList } from "./review-list";

export { Stars } from "./review-card";

/** "What users say": approved reviews with a rating summary. Cached per product; admin changes refresh it immediately. */
export async function UserReviews({ slug, name }: { slug: string; name: string }) {
  const { count, average, distribution, reviews } = await getProductReviews(slug);
  const writeHref = `/write-a-review?product=${slug}`;

  if (!count) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border-strong bg-white p-8 text-center">
        <IllEmpty className="h-24 w-32" />
        <p className="font-ui text-[16px] font-semibold text-ink-900">No user reviews yet</p>
        <p className="max-w-md font-body text-[15px] leading-6 text-ink-600">
          We only publish genuine reviews from real users, after moderation. Use {name}? Be the first to share your experience.
        </p>
        <Link href={writeHref} rel="nofollow" className="btn btn-blue btn-md">
          <PencilSimple size={16} aria-hidden />
          <span>Write the first review</span>
        </Link>
      </div>
    );
  }

  // Average of each detailed rating, across the reviews that gave one
  const aspects = RATING_KEYS.map((k) => {
    const vals = reviews.map((r) => r.ratings[k]).filter((v): v is number => typeof v === "number");
    return { k, label: RATING_LABELS[k], avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null };
  }).filter((a) => a.avg !== null);

  return (
    <div className="space-y-4">
      <div className="grid gap-6 rounded-lg border border-border bg-white p-5 md:grid-cols-[200px_minmax(0,1fr)] md:p-6 lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-display text-[44px] leading-none font-semibold text-ink-900 tabular">{average.toFixed(1)}</p>
          <div className="mt-2">
            <Stars value={average} size={18} />
          </div>
          <p className="mt-1.5 font-ui text-[13px] text-ink-600">
            From {count} user review{count === 1 ? "" : "s"}
          </p>
          <Link href={writeHref} rel="nofollow" className="btn btn-blue btn-sm mt-4">
            <PencilSimple size={14} aria-hidden />
            <span>Write a review</span>
          </Link>
        </div>
        <ul className="space-y-1.5 self-center" aria-label="Rating distribution">
          {[5, 4, 3, 2, 1].map((s) => {
            const n = distribution[s - 1];
            return (
              <li key={s} className="flex items-center gap-3 font-ui text-[13px] text-ink-700">
                <span className="w-12 tabular">{s} star</span>
                <span className="h-2 flex-1 overflow-hidden rounded-[3px] bg-[#EEF1F7]" aria-hidden>
                  <span className="block h-full rounded-[3px] bg-star" style={{ width: `${(n / count) * 100}%` }} />
                </span>
                <span className="w-8 text-right text-ink-500 tabular">{n}</span>
              </li>
            );
          })}
        </ul>
        {aspects.length ? (
          <dl className="space-y-2 self-center md:col-span-2 lg:col-span-1 lg:border-l lg:border-border lg:pl-6">
            {aspects.map((a) => (
              <div key={a.k} className="flex items-center justify-between gap-3 font-ui text-[13px]">
                <dt className="text-ink-700">{a.label}</dt>
                <dd className="flex items-center gap-2">
                  <Stars value={Math.round((a.avg ?? 0) * 10) / 10} size={13} />
                  <span className="w-7 text-right font-semibold text-ink-900 tabular">{(a.avg ?? 0).toFixed(1)}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      <p className="font-ui text-[12px] leading-5 text-ink-500">
        User reviews are moderated against our{" "}
        <Link href="/review-guidelines" className="underline decoration-border-strong underline-offset-2 hover:text-blue-500">
          review guidelines
        </Link>{" "}
        and don&rsquo;t affect our Verdict Score. We never write or pay for reviews.
      </p>
      <ReviewList reviews={reviews} />
    </div>
  );
}

/** Compact rating line for the product header. */
export async function UserRatingLine({ slug }: { slug: string }) {
  const { count, average } = await getProductReviews(slug);
  if (!count)
    return (
      <p className="font-ui text-[13px] text-ink-500">
        No user reviews yet ·{" "}
        <Link href={`/write-a-review?product=${slug}`} rel="nofollow" className="font-semibold text-blue-500 hover:text-blue-600">
          Write one
        </Link>
      </p>
    );
  return (
    <a href="#user-reviews" className="flex items-center gap-2 font-ui text-[13px] text-ink-700 hover:text-blue-500">
      <Stars value={average} size={14} />
      <span className="font-semibold text-ink-900 tabular">{average.toFixed(1)}</span>
      <span>
        from {count} user review{count === 1 ? "" : "s"}
      </span>
    </a>
  );
}
