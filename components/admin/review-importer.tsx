"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { type ImportResult, importReviews } from "@/app/admin/actions";
import { Check, DownloadSimple, UploadSimple, Warning } from "@/components/icons";
import { IMPORT_COLUMNS, MAX_IMPORT_ROWS, parseCsv, reviewSchema, toCsv } from "@/lib/reviews/schema";

interface Parsed {
  row: number;
  raw: Record<string, unknown>;
  product?: string;
  error?: string;
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[\s-]+/g, "_");

export function ReviewImporter({ products }: { products: { slug: string; name: string }[] }) {
  const router = useRouter();
  const [fileName, setFileName] = useState<string>();
  const [rows, setRows] = useState<Parsed[]>([]);
  const [fileError, setFileError] = useState<string>();
  const [moderation, setModeration] = useState<"pending" | "approved">("pending");
  const [attested, setAttested] = useState(false);
  const [result, setResult] = useState<ImportResult>();
  const [pending, start] = useTransition();

  // Products match by slug or by name, case-insensitively
  const lookup = useMemo(() => {
    const m = new Map<string, { slug: string; name: string }>();
    products.forEach((p) => {
      m.set(p.slug.toLowerCase(), p);
      m.set(p.name.toLowerCase(), p);
    });
    return m;
  }, [products]);

  function validate(records: Record<string, unknown>[]): Parsed[] {
    return records.map((rec, i) => {
      const row = i + 2; // line number in the file (row 1 is the header)
      const productRaw = String(rec.product ?? rec.product_slug ?? "").trim();
      const product = lookup.get(productRaw.toLowerCase());
      const raw = { ...rec, product_slug: product?.slug ?? "" };
      delete (raw as Record<string, unknown>).product;
      if (!productRaw) return { row, raw, error: "Missing product" };
      if (!product) return { row, raw, error: `Unknown product "${productRaw}"` };
      const r = reviewSchema.safeParse(raw);
      if (!r.success) {
        const i0 = r.error.issues[0];
        return { row, raw, product: product.name, error: `${String(i0?.path[0] ?? "")}: ${i0?.message}`.replace(/^: /, "") };
      }
      return { row, raw, product: product.name };
    });
  }

  async function onFile(file: File | undefined) {
    setResult(undefined);
    setFileError(undefined);
    setRows([]);
    if (!file) return;
    setFileName(file.name);
    if (file.size > 10 * 1024 * 1024) return setFileError("File is larger than 10 MB.");
    const text = await file.text();
    let records: Record<string, unknown>[] = [];
    try {
      if (/\.json$/i.test(file.name) || text.trim().startsWith("[")) {
        const json = JSON.parse(text);
        if (!Array.isArray(json)) throw new Error("JSON must be an array of review objects.");
        records = json.map((o) => Object.fromEntries(Object.entries(o as object).map(([k, v]) => [norm(k), v])));
      } else {
        const grid = parseCsv(text);
        if (grid.length < 2) throw new Error("The file needs a header row and at least one review.");
        const header = grid[0].map(norm);
        if (!header.includes("product") && !header.includes("product_slug")) throw new Error('Missing a "product" column.');
        records = grid.slice(1).map((cells) => Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ""])));
      }
    } catch (err) {
      return setFileError(err instanceof Error ? err.message : "Couldn't read the file.");
    }
    if (records.length > MAX_IMPORT_ROWS) return setFileError(`The file has ${records.length} rows. Import up to ${MAX_IMPORT_ROWS} at a time.`);
    setRows(validate(records));
  }

  const valid = rows.filter((r) => !r.error);
  const invalid = rows.filter((r) => r.error);
  const canImport = valid.length > 0 && attested && !pending;

  function runImport() {
    start(async () => {
      const res = await importReviews({ meta: { moderation, attested, file_name: fileName }, rows: valid.map((r) => r.raw) });
      setResult(res);
      if (res.ok) {
        setRows([]);
        setFileName(undefined);
        router.refresh();
      }
    });
  }

  function downloadTemplate() {
    const blob = new Blob([toCsv([[...IMPORT_COLUMNS]])], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "getstackverdict-reviews-template.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="mt-6 space-y-5">
      {/* Step 1: batch details */}
      <div className="rounded-lg border border-border bg-white p-5 md:p-6">
        <p className="font-display text-[17px] font-semibold text-ink-900">1. About these reviews</p>
        <div className="mt-3 grid max-w-[260px] gap-4">
          <label className="font-ui text-[13px] font-semibold text-ink-900">
            After import
            <select value={moderation} onChange={(e) => setModeration(e.target.value as "pending" | "approved")} className="mt-1.5 block h-10 w-full rounded-md border border-border-strong bg-white px-3 font-ui text-[14px] font-normal text-ink-900">
              <option value="pending">Hold for approval</option>
              <option value="approved">Publish immediately</option>
            </select>
          </label>
        </div>
        <label className="mt-4 flex items-start gap-2.5 rounded-md border border-border bg-surface-subtle p-3 font-ui text-[13px] leading-5 text-ink-800">
          <input type="checkbox" checked={attested} onChange={(e) => setAttested(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A65FC]" />
          <span>
            I confirm these are genuine reviews written by real users of each product, that we have permission to publish them, and that none were written or paid for by us or a vendor without disclosure. (US FTC rules and Canada&rsquo;s Competition Act prohibit fake or misattributed reviews.)
          </span>
        </label>
      </div>

      {/* Step 2: file */}
      <div className="rounded-lg border border-border bg-white p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-[17px] font-semibold text-ink-900">2. Choose a file</p>
          <button type="button" onClick={downloadTemplate} className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
            <DownloadSimple size={15} aria-hidden /> Download CSV template
          </button>
        </div>
        <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border-strong bg-surface-subtle px-4 py-8 text-center hover:border-blue-500">
          <UploadSimple size={26} className="text-blue-500" aria-hidden />
          <span className="font-ui text-[14px] font-semibold text-ink-900">{fileName ?? "Choose a .csv or .json file"}</span>
          <span className="font-ui text-[12px] text-ink-500">Checked in your browser first; nothing is saved until you import.</span>
          <input type="file" accept=".csv,.json,text/csv,application/json" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        {fileError ? (
          <p role="alert" className="mt-3 font-ui text-[13px] font-medium text-[#9E2A2A]">
            {fileError}
          </p>
        ) : null}
      </div>

      {/* Step 3: preview */}
      {rows.length ? (
        <div className="rounded-lg border border-border bg-white p-5 md:p-6">
          <p className="font-display text-[17px] font-semibold text-ink-900">3. Check and import</p>
          <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-ui text-[13px]">
            <span className="inline-flex items-center gap-1 font-semibold text-green-800">
              <Check size={13} weight="bold" aria-hidden /> {valid.length} ready
            </span>
            {invalid.length ? (
              <span className="inline-flex items-center gap-1 font-semibold text-[#9E2A2A]">
                <Warning size={13} weight="fill" aria-hidden /> {invalid.length} with errors (skipped)
              </span>
            ) : null}
          </p>

          <div className="mt-3 max-h-[420px] overflow-auto rounded-md border border-border">
            <table className="w-full min-w-[720px] font-ui text-[12px]">
              <thead className="sticky top-0 border-b border-border bg-surface-subtle text-left text-ink-600">
                <tr>
                  <th className="px-3 py-2 font-semibold">Row</th>
                  <th className="px-3 py-2 font-semibold">Product</th>
                  <th className="px-3 py-2 font-semibold">Rating</th>
                  <th className="px-3 py-2 font-semibold">Title</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.slice(0, 300).map((r) => (
                  <tr key={r.row} className={r.error ? "bg-[#FFF8F6]" : ""}>
                    <td className="px-3 py-1.5 text-ink-500 tabular">{r.row}</td>
                    <td className="px-3 py-1.5 text-ink-900">{r.product ?? String(r.raw.product_slug || "—")}</td>
                    <td className="px-3 py-1.5 text-ink-900 tabular">{String(r.raw.overall ?? "")}</td>
                    <td className="max-w-[280px] truncate px-3 py-1.5 text-ink-800">{String(r.raw.title ?? "")}</td>
                    <td className="px-3 py-1.5">{r.error ? <span className="text-[#9E2A2A]">{r.error}</span> : <span className="text-green-800">Ready</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 300 ? <p className="mt-2 font-ui text-[12px] text-ink-500">Showing the first 300 of {rows.length} rows.</p> : null}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={runImport} disabled={!canImport} className="btn btn-blue btn-md disabled:cursor-not-allowed disabled:opacity-50">
              <span>{pending ? "Importing…" : `Import ${valid.length} review${valid.length === 1 ? "" : "s"}`}</span>
            </button>
            {!canImport && !pending ? (
              <p className="font-ui text-[12px] text-ink-500">{!attested ? "Tick the confirmation above." : ""}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {result ? (
        <div role="status" className={`rounded-lg border p-4 font-ui text-[14px] ${result.ok ? "border-green-200 bg-green-50 text-green-900" : "border-[#F2D4CF] bg-[#FFF5F4] text-[#9E2A2A]"}`}>
          <p className="font-semibold">{result.message}</p>
          {result.duplicates ? <p className="mt-1 text-[13px]">{result.duplicates} already imported (same product and reference ID) and skipped.</p> : null}
          {result.invalid.length ? (
            <ul className="mt-2 list-disc pl-5 text-[13px]">
              {result.invalid.slice(0, 10).map((i) => (
                <li key={i.row}>
                  Row {i.row}: {i.error}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
