import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle, ClipboardText, EnvelopeSimple, ShieldCheck, SignOut } from "@/components/icons";
import { ReviewerSignIn, WriteReviewForm } from "@/components/review/write-review-form";
import { PageBar } from "@/components/site/page-bar";
import { getProduct, products } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { signOutReviewer } from "./actions";

export const metadata: Metadata = pageMetadata({
  title: "Write a Review",
  description: "Share your experience with business software. Real reviews from US and Canadian users help other buyers choose, and every review is moderated.",
  path: "/write-a-review",
});

const STATUS: Record<string, { label: string; cls: string }> = {
  pending: { label: "In moderation", cls: "bg-[#FFF6E5] text-[#8A5A00]" },
  approved: { label: "Published", cls: "bg-green-50 text-green-800" },
  rejected: { label: "Not published", cls: "bg-[#FFF5F4] text-[#9E2A2A]" },
};
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const STEPS = [
  { icon: EnvelopeSimple, t: "Confirm your email", d: "One-time link, no password. Your email is never shown." },
  { icon: ClipboardText, t: "Write about your experience", d: "About 5 minutes. Ratings, pros, cons and a few details about your company." },
  { icon: ShieldCheck, t: "We moderate it", d: "A person checks every review against our guidelines before it goes live." },
];

export default function WriteReviewPage({ searchParams }: PageProps<"/write-a-review">) {
  return (
    <>
      <PageBar crumbs={[{ label: "Write a review" }]} showDisclosure={false} />
      <section className="border-b border-border bg-surface-subtle">
        <div className="container-site py-10 md:py-12">
          <p className="eyebrow text-blue-500">Share your experience</p>
          <h1 className="mt-3 max-w-3xl font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">Write a software review</h1>
          <p className="mt-4 max-w-[64ch] font-body text-[19px] leading-[31px] text-ink-700">
            Your honest review helps other US and Canadian businesses choose the right software. We never pay for reviews, and vendors can&apos;t remove the ones they don&apos;t like.
          </p>
        </div>
      </section>

      <div className="container-site grid gap-10 py-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <Suspense fallback={<div className="h-[320px] animate-pulse rounded-lg border border-border bg-surface-subtle" />}>
            <ReviewerArea searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-border bg-white p-6">
            <p className="font-display text-[17px] font-semibold text-ink-900">How it works</p>
            <ol className="mt-4 space-y-4">
              {STEPS.map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-500">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-ui text-[14px] font-semibold text-ink-900">{t}</p>
                    <p className="font-ui text-[13px] leading-5 text-ink-600">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-lg border border-border bg-white p-6">
            <p className="font-display text-[17px] font-semibold text-ink-900">What makes a helpful review</p>
            <ul className="mt-3 space-y-2">
              {["What you use it for, and for how long", "Specific features that helped or got in the way", "Setup, support and pricing surprises", "Anything US or Canada specific, like payroll tax or GST/HST"].map((x) => (
                <li key={x} className="flex gap-2 font-ui text-[13px] leading-5 text-ink-700">
                  <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-green-600" aria-hidden /> {x}
                </li>
              ))}
            </ul>
            <Link href="/review-guidelines" className="mt-4 inline-block font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
              Read the full review guidelines
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

async function ReviewerArea({ searchParams }: { searchParams: PageProps<"/write-a-review">["searchParams"] }) {
  const sp = await searchParams;
  const productParam = typeof sp.product === "string" && getProduct(sp.product) ? sp.product : undefined;
  const linkError = sp.error === "link";

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return <ReviewerSignIn product={productParam} linkError={linkError} />;

  const { data: mine } = await supabase.from("user_reviews").select("id, product_slug, title, moderation, created_at").eq("user_id", claims.sub).eq("source", "site").order("created_at", { ascending: false });
  const reviewed = new Set((mine ?? []).map((r) => r.product_slug));
  const options = products
    .filter((p) => !reviewed.has(p.slug))
    .map((p) => ({ slug: p.slug, name: p.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const defaultProduct = productParam && !reviewed.has(productParam) ? productParam : undefined;
  const already = productParam && reviewed.has(productParam) ? getProduct(productParam) : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-white px-5 py-3">
        <p className="font-ui text-[14px] text-ink-700">
          Signed in as <span className="font-semibold text-ink-900">{String(claims.email ?? "")}</span>
        </p>
        <form action={signOutReviewer}>
          <button type="submit" className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-ink-600 hover:text-blue-500">
            <SignOut size={14} aria-hidden /> Sign out
          </button>
        </form>
      </div>

      {already ? (
        <p className="rounded-md border border-blue-100 bg-blue-50 px-4 py-3 font-ui text-[14px] text-ink-800">
          You&apos;ve already reviewed {already.name}. Each person can review a product once; you can review a different product below.
        </p>
      ) : null}

      {mine?.length ? (
        <section aria-labelledby="your-reviews" className="rounded-lg border border-border bg-white p-5 md:p-6">
          <h2 id="your-reviews" className="font-display text-[17px] font-semibold text-ink-900">
            Your reviews
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {mine.map((r) => {
              const s = STATUS[r.moderation] ?? STATUS.pending;
              const p = getProduct(r.product_slug);
              return (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <p className="font-ui text-[14px] font-semibold text-ink-900">{p?.name ?? r.product_slug}</p>
                    <p className="truncate font-ui text-[13px] text-ink-600">
                      {r.title} · {dateFmt.format(new Date(r.created_at))}
                    </p>
                  </div>
                  <span className={`rounded-[4px] px-2 py-0.5 font-ui text-[12px] font-semibold ${s.cls}`}>{s.label}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {options.length ? (
        <WriteReviewForm products={options} defaultProduct={defaultProduct} />
      ) : (
        <p className="rounded-lg border border-border bg-white p-6 font-ui text-[15px] text-ink-700">You&apos;ve reviewed every product we cover. Thank you!</p>
      )}
    </div>
  );
}
