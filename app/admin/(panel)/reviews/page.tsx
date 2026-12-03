import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { deleteReview, moderateReview } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { CountryFlag } from "@/components/brand/country-flag";
import { Plus, Star, UploadSimple } from "@/components/icons";
import { requireStaff } from "@/lib/auth";
import { getProduct, products } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Reviews" };

const PAGE_SIZE = 25;
const STATUSES = ["all", "pending", "approved", "rejected"] as const;
const SOURCE_LABEL: Record<string, string> = { site: "Site", admin: "Added by staff", import: "Imported" };

export default function ReviewsAdminPage({ searchParams }: PageProps<"/admin/reviews">) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] leading-9 font-semibold text-ink-900">Reviews</h1>
          <p className="mt-1 font-ui text-[14px] text-ink-600">Approve, reject or delete reviews. Only approved reviews appear on the site.</p>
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
      <Suspense fallback={<div className="mt-6 h-[400px] animate-pulse rounded-lg border border-border bg-white" />}>
        <ReviewsTable searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ReviewsTable({ searchParams }: { searchParams: PageProps<"/admin/reviews">["searchParams"] }) {
  await requireStaff();
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const status = (STATUSES as readonly string[]).includes(one(sp.status)) ? one(sp.status) : "all";
  const product = one(sp.product);
  const q = one(sp.q).trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(one(sp.page), 10) || 1);
  const saved = one(sp.saved) === "1";

  const db = await createClient();
  let query = db
    .from("user_reviews")
    .select("id, product_slug, overall, title, reviewer_name, reviewer_title, country, source, moderation, reviewed_at, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (status !== "all") query = query.eq("moderation", status);
  if (product) query = query.eq("product_slug", product);
  if (q) query = query.ilike("title", `%${q.replace(/[%_]/g, "")}%`);
  const { data: rows, count, error } = await query;
  const total = count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const link = (p: number) => {
    const u = new URLSearchParams();
    if (status !== "all") u.set("status", status);
    if (product) u.set("product", product);
    if (q) u.set("q", q);
    if (p > 1) u.set("page", String(p));
    return `/admin/reviews${u.size ? `?${u}` : ""}`;
  };
  const sorted = [...products].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="mt-6 space-y-4">
      {saved ? <p className="rounded-md border border-green-200 bg-green-50 px-4 py-2.5 font-ui text-[14px] text-green-800">Review saved.</p> : null}

      <form className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-white p-4" action="/admin/reviews">
        <label className="font-ui text-[12px] font-semibold text-ink-700">
          Status
          <select name="status" defaultValue={status} className="mt-1 block h-9 rounded-sm border border-border-strong bg-white px-2 font-ui text-[14px] text-ink-900 capitalize">
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="font-ui text-[12px] font-semibold text-ink-700">
          Product
          <select name="product" defaultValue={product} className="mt-1 block h-9 max-w-[260px] rounded-sm border border-border-strong bg-white px-2 font-ui text-[14px] text-ink-900">
            <option value="">All products</option>
            {sorted.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="min-w-[200px] flex-1 font-ui text-[12px] font-semibold text-ink-700">
          Search titles
          <input name="q" defaultValue={q} placeholder="e.g. onboarding" className="mt-1 block h-9 w-full rounded-sm border border-border-strong bg-white px-2 font-ui text-[14px] text-ink-900" />
        </label>
        <button type="submit" className="btn btn-secondary btn-sm h-9">
          <span>Apply</span>
        </button>
      </form>

      {error ? <p className="font-ui text-[14px] text-[#9E2A2A]">Couldn&rsquo;t load reviews.</p> : null}

      <div className="overflow-x-auto rounded-lg border border-border bg-white">
        <table className="w-full min-w-[900px] font-ui text-[13px]">
          <thead className="border-b border-border bg-surface-subtle text-left text-ink-600">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Review</th>
              <th className="px-4 py-2.5 font-semibold">Product</th>
              <th className="px-4 py-2.5 font-semibold">Rating</th>
              <th className="px-4 py-2.5 font-semibold">Source</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {(rows ?? []).map((r) => (
              <tr key={r.id} className="align-top">
                <td className="max-w-[320px] px-4 py-3">
                  <p className="font-semibold text-ink-900">{r.title}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-ink-500">
                    {r.country === "US" || r.country === "CA" ? <CountryFlag code={r.country} height={9} /> : null}
                    {[r.reviewer_name, r.reviewer_title].filter(Boolean).join(", ") || "Anonymous"} · {r.reviewed_at ?? r.created_at.slice(0, 10)}
                  </p>
                </td>
                <td className="px-4 py-3 text-ink-800">{getProduct(r.product_slug)?.name ?? r.product_slug}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 font-semibold text-ink-900 tabular">
                    <Star size={13} weight="fill" className="text-star" aria-hidden /> {Number(r.overall).toFixed(1)}
                  </span>
                </td>
                <td className="max-w-[200px] px-4 py-3 text-ink-700">
                  <p>{SOURCE_LABEL[r.source] ?? r.source}</p>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-[4px] px-1.5 py-0.5 text-[11px] font-semibold capitalize ${r.moderation === "approved" ? "bg-green-50 text-green-800" : r.moderation === "pending" ? "bg-blue-50 text-blue-700" : "bg-[#FFF2F0] text-[#9E2A2A]"}`}
                  >
                    {r.moderation}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    {r.moderation !== "approved" ? (
                      <form action={moderateReview}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="status" value="approved" />
                        <button className="h-7 rounded-sm border border-green-300 bg-green-50 px-2 text-[12px] font-semibold text-green-800 hover:bg-green-100">Approve</button>
                      </form>
                    ) : null}
                    {r.moderation !== "rejected" ? (
                      <form action={moderateReview}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="status" value="rejected" />
                        <button className="h-7 rounded-sm border border-border-strong bg-white px-2 text-[12px] font-semibold text-ink-700 hover:border-ink-400">{r.moderation === "approved" ? "Unpublish" : "Reject"}</button>
                      </form>
                    ) : null}
                    <form action={deleteReview}>
                      <input type="hidden" name="id" value={r.id} />
                      <ConfirmSubmit message={`Permanently delete "${r.title}"? This can't be undone.`} className="h-7 rounded-sm border border-[#F2D4CF] bg-white px-2 text-[12px] font-semibold text-[#9E2A2A] hover:bg-[#FFF5F4]">
                        Delete
                      </ConfirmSubmit>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows?.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[14px] text-ink-500">
                  No reviews match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between font-ui text-[13px] text-ink-600">
        <span className="tabular">
          {total.toLocaleString("en-US")} review{total === 1 ? "" : "s"} · page {page} of {pages}
        </span>
        <span className="flex gap-2">
          {page > 1 ? (
            <Link href={link(page - 1)} className="font-semibold text-blue-500">
              ← Previous
            </Link>
          ) : null}
          {page < pages ? (
            <Link href={link(page + 1)} className="font-semibold text-blue-500">
              Next →
            </Link>
          ) : null}
        </span>
      </div>
    </div>
  );
}
