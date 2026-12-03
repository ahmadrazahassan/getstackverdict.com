import type { Metadata } from "next";
import { Suspense } from "react";
import { undoImport } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { ReviewImporter } from "@/components/admin/review-importer";
import { ArrowCounterClockwise } from "@/components/icons";
import { requireStaff } from "@/lib/auth";
import { products } from "@/lib/data";
import { IMPORT_COLUMNS, MAX_IMPORT_ROWS } from "@/lib/reviews/schema";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Bulk import" };

const COLUMN_HELP: Record<(typeof IMPORT_COLUMNS)[number], string> = {
  product: "Required. Product name or slug, e.g. “Xero” or “xero”",
  overall: "Required. 1 to 5 (halves allowed)",
  title: "Required. 3–200 characters",
  pros: "Required",
  cons: "Required",
  body: "Full review text",
  reviewer_name: "Display name shown publicly",
  reviewer_title: "Job title",
  company_size: "1-10, 11-50, 51-200, 201-500, 501-1000 or 1000+",
  industry: "Free text",
  country: "US or CA",
  region: "State or province",
  usage_duration: "<6 months, 6-12 months, 1-2 years or 2+ years",
  role_in_purchase: "e.g. Decision maker",
  likelihood_to_recommend: "0 to 10",
  ease_of_use: "1 to 5",
  functionality: "1 to 5",
  value: "1 to 5",
  support: "1 to 5",
  reviewed_at: "Date of the review, YYYY-MM-DD",
  source_url: "Link to the original, for your records (not shown publicly)",
  external_ref: "Your ID for the review; re-importing the same ID for the same product is skipped",
  verification: "unverified, work_email, linkedin or evidence",
  incentive_disclosed: "true if the reviewer got an incentive",
};

export default function ImportPage() {
  return (
    <>
      <h1 className="font-display text-[28px] leading-9 font-semibold text-ink-900">Bulk import reviews</h1>
      <p className="mt-1 max-w-[75ch] font-ui text-[14px] leading-5 text-ink-600">
        Upload a CSV or JSON file of genuine reviews you have permission to publish, such as your own customer survey results. You&rsquo;ll see a preview with any errors before anything is saved, and every import can be undone. Up to {MAX_IMPORT_ROWS.toLocaleString("en-US")} rows per file.
      </p>
      <Suspense fallback={<div className="mt-6 h-[400px] animate-pulse rounded-lg border border-border bg-white" />}>
        <Guarded />
      </Suspense>

      <details className="mt-10 rounded-lg border border-border bg-white p-5">
        <summary className="cursor-pointer font-display text-[17px] font-semibold text-ink-900">File columns</summary>
        <p className="mt-2 font-ui text-[13px] text-ink-600">The first row must be the column names. Column order doesn&rsquo;t matter, and unknown columns are ignored. JSON files are an array of objects with the same keys.</p>
        <table className="mt-3 w-full font-ui text-[13px]">
          <tbody className="divide-y divide-border">
            {IMPORT_COLUMNS.map((c) => (
              <tr key={c}>
                <td className="py-2 pr-4 font-mono text-[12px] font-semibold text-ink-900">{c}</td>
                <td className="py-2 text-ink-700">{COLUMN_HELP[c]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}

async function Guarded() {
  await requireStaff();
  const options = products.map((p) => ({ slug: p.slug, name: p.name }));
  const db = await createClient();
  const { data: batches } = await db.from("review_import_batches").select("id, file_name, row_count, created_at").order("created_at", { ascending: false }).limit(20);

  return (
    <>
      <ReviewImporter products={options} />
      <section className="mt-10">
        <h2 className="font-display text-[19px] font-semibold text-ink-900">Recent imports</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-border bg-white">
          <table className="w-full min-w-[640px] font-ui text-[13px]">
            <thead className="border-b border-border bg-surface-subtle text-left text-ink-600">
              <tr>
                <th className="px-4 py-2.5 font-semibold">File</th>
                <th className="px-4 py-2.5 text-right font-semibold">Reviews</th>
                <th className="px-4 py-2.5 font-semibold">Imported</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {(batches ?? []).map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2.5 text-ink-600">{b.file_name ?? "—"}</td>
                  <td className="px-4 py-2.5 text-right text-ink-900 tabular">{b.row_count}</td>
                  <td className="px-4 py-2.5 text-ink-600 tabular">{new Date(b.created_at).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</td>
                  <td className="px-4 py-2.5 text-right">
                    <form action={undoImport}>
                      <input type="hidden" name="id" value={b.id} />
                      <ConfirmSubmit
                        message={`Undo this import? All ${b.row_count} reviews from it will be permanently deleted.`}
                        className="inline-flex h-7 items-center gap-1 rounded-sm border border-[#F2D4CF] bg-white px-2 text-[12px] font-semibold text-[#9E2A2A] hover:bg-[#FFF5F4]"
                      >
                        <ArrowCounterClockwise size={12} aria-hidden /> Undo import
                      </ConfirmSubmit>
                    </form>
                  </td>
                </tr>
              ))}
              {!batches?.length ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-ink-500">
                    No imports yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
