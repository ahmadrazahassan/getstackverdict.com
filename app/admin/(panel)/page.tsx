import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Plus, UploadSimple } from "@/components/icons";
import { requireStaff } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Overview" };

export default function AdminHome() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] leading-9 font-semibold text-ink-900">Overview</h1>
          <p className="mt-1 font-ui text-[14px] text-ink-600">Reviews, signups and outbound clicks at a glance.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/reviews/new" className="btn btn-blue btn-sm">
            <Plus size={14} weight="bold" aria-hidden />
            <span>Add review</span>
          </Link>
          <Link href="/admin/reviews/import" className="btn btn-secondary btn-sm">
            <UploadSimple size={14} aria-hidden />
            <span>Bulk import</span>
          </Link>
        </div>
      </div>
      <Suspense fallback={<div className="mt-6 h-[120px] animate-pulse rounded-lg border border-border bg-white" />}>
        <Stats />
      </Suspense>
    </>
  );
}

/** Request-time date for the 30-day click window (kept outside render for the React purity rule). */
function thirtyDaysAgo() {
  return new Date(Date.now() - 30 * 864e5).toISOString();
}

async function Stats() {
  await requireStaff();
  const db = await createClient();
  const since = thirtyDaysAgo();
  const count = async (q: PromiseLike<{ count: number | null }>) => (await q).count ?? 0;
  const [pending, approved, rejected, subscribers, clicks, messages] = await Promise.all([
    count(db.from("user_reviews").select("id", { count: "exact", head: true }).eq("moderation", "pending")),
    count(db.from("user_reviews").select("id", { count: "exact", head: true }).eq("moderation", "approved")),
    count(db.from("user_reviews").select("id", { count: "exact", head: true }).eq("moderation", "rejected")),
    count(db.from("newsletter_subscribers").select("id", { count: "exact", head: true }).is("unsubscribed_at", null)),
    count(db.from("outbound_clicks").select("id", { count: "exact", head: true }).eq("is_bot", false).gte("created_at", since)),
    count(db.from("contact_messages").select("id", { count: "exact", head: true })),
  ]);

  const tiles = [
    { label: "Reviews waiting for approval", value: pending, href: "/admin/reviews?status=pending", emphasis: pending > 0 },
    { label: "Published reviews", value: approved, href: "/admin/reviews?status=approved" },
    { label: "Rejected reviews", value: rejected, href: "/admin/reviews?status=rejected" },
    { label: "Newsletter subscribers", value: subscribers },
    { label: "Outbound clicks, last 30 days", value: clicks },
    { label: "Contact messages", value: messages },
  ];

  return (
    <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
      {tiles.map((t) => (
        <div key={t.label} className="bg-white px-5 py-4">
          <dt className="font-ui text-[12px] font-medium text-ink-500">{t.label}</dt>
          <dd className={`mt-1 font-display text-[28px] leading-8 font-semibold tabular ${t.emphasis ? "text-blue-600" : "text-ink-900"}`}>{t.value.toLocaleString("en-US")}</dd>
          {t.href ? (
            <dd className="mt-1">
              <Link href={t.href} className="inline-flex items-center gap-1 font-ui text-[12px] font-semibold text-blue-500 hover:text-blue-600">
                View <ArrowRight size={12} aria-hidden />
              </Link>
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
