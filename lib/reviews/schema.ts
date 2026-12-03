import { z } from "zod";

/*
 * One schema for every way a review enters the system: the admin form, bulk import, and (later) the public form.
 * Shared by the browser (import preview) and the server (the real check), so both agree on what's valid.
 */

export const RATING_KEYS = ["ease_of_use", "functionality", "value", "support"] as const;
export const RATING_LABELS: Record<(typeof RATING_KEYS)[number], string> = {
  ease_of_use: "Ease of use",
  functionality: "Features",
  value: "Value for money",
  support: "Customer support",
};

export const COMPANY_SIZES = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"] as const;
export const USAGE = ["<6 months", "6-12 months", "1-2 years", "2+ years"] as const;
export const VERIFICATION = ["unverified", "work_email", "linkedin", "evidence"] as const;
export const MODERATION = ["pending", "approved", "rejected"] as const;

const blankToUndef = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);
const optText = (max: number) => z.preprocess(blankToUndef, z.string().trim().max(max).optional());
const rating = z.preprocess(blankToUndef, z.coerce.number().min(1, "Ratings are 1 to 5").max(5, "Ratings are 1 to 5").optional());

/** A single review's content (source details are set per form or per import batch). */
export const reviewSchema = z.object({
  product_slug: z.string().trim().min(1, "Pick a product"),
  overall: z.coerce.number({ error: "Overall rating is required" }).min(1, "Overall rating is 1 to 5").max(5, "Overall rating is 1 to 5"),
  title: z.string().trim().min(3, "Title needs at least 3 characters").max(200),
  pros: z.string().trim().min(3, "Pros are required").max(5000),
  cons: z.string().trim().min(3, "Cons are required").max(5000),
  body: optText(20000),
  reviewer_name: optText(120),
  reviewer_title: optText(120),
  company_size: z.preprocess(blankToUndef, z.enum(COMPANY_SIZES).optional()),
  industry: optText(120),
  country: z.preprocess((v) => (typeof v === "string" ? v.trim().toUpperCase() || undefined : v), z.enum(["US", "CA"]).optional()),
  region: optText(80),
  usage_duration: z.preprocess(blankToUndef, z.enum(USAGE).optional()),
  role_in_purchase: optText(120),
  likelihood_to_recommend: z.preprocess(blankToUndef, z.coerce.number().int().min(0).max(10).optional()),
  ease_of_use: rating,
  functionality: rating,
  value: rating,
  support: rating,
  reviewed_at: z.preprocess(blankToUndef, z.iso.date("Use YYYY-MM-DD").optional()),
  source_url: z.preprocess(blankToUndef, z.url("Must be a full URL").optional()),
  external_ref: optText(120),
  verification: z.preprocess(blankToUndef, z.enum(VERIFICATION).default("unverified")),
  incentive_disclosed: z.preprocess((v) => v === true || v === "true" || v === "on" || v === "1" || v === "yes", z.boolean()).default(false),
});
export type ReviewInput = z.infer<typeof reviewSchema>;

/** Batch-level details for a bulk import. */
export const importMetaSchema = z.object({
  moderation: z.enum(["pending", "approved"]),
  attested: z.literal(true, { error: "Confirm the reviews are genuine and you have permission to publish them" }),
  file_name: z.string().max(200).optional(),
});

export const MAX_IMPORT_ROWS = 1000;

/** Columns accepted in an import file, in template order. */
export const IMPORT_COLUMNS = [
  "product",
  "overall",
  "title",
  "pros",
  "cons",
  "body",
  "reviewer_name",
  "reviewer_title",
  "company_size",
  "industry",
  "country",
  "region",
  "usage_duration",
  "role_in_purchase",
  "likelihood_to_recommend",
  "ease_of_use",
  "functionality",
  "value",
  "support",
  "reviewed_at",
  "source_url",
  "external_ref",
  "verification",
  "incentive_disclosed",
] as const;

/** Maps the review's form/import fields to the database row. */
export function toRow(r: ReviewInput) {
  const ratings = Object.fromEntries(RATING_KEYS.filter((k) => r[k] !== undefined).map((k) => [k, r[k] as number]));
  return {
    product_slug: r.product_slug,
    overall: Math.round(r.overall * 10) / 10,
    ratings,
    title: r.title,
    pros: r.pros,
    cons: r.cons,
    body: r.body ?? null,
    reviewer_name: r.reviewer_name ?? null,
    reviewer_title: r.reviewer_title ?? null,
    company_size: r.company_size ?? null,
    industry: r.industry ?? null,
    country: r.country ?? null,
    region: r.region ?? null,
    usage_duration: r.usage_duration ?? null,
    role_in_purchase: r.role_in_purchase ?? null,
    likelihood_to_recommend: r.likelihood_to_recommend ?? null,
    reviewed_at: r.reviewed_at ?? null,
    source_url: r.source_url ?? null,
    external_ref: r.external_ref ?? null,
    verification: r.verification,
    incentive_disclosed: r.incentive_disclosed,
  };
}

/** Minimal RFC 4180 CSV parser (quoted fields, escaped quotes, newlines inside quotes, BOM). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const s = text.replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"') {
        if (s[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

export function toCsv(rows: (string | number | null | undefined)[][]): string {
  const esc = (v: string | number | null | undefined) => {
    const t = v === null || v === undefined ? "" : String(v);
    return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  return rows.map((r) => r.map(esc).join(",")).join("\r\n");
}

/* ---------------- public "Write a review" form ---------------- */

/** What a signed-in reviewer can submit. Trust fields (verification, source, moderation) are never taken from the form. */
export const publicReviewSchema = reviewSchema
  .pick({
    product_slug: true,
    overall: true,
    title: true,
    pros: true,
    cons: true,
    body: true,
    reviewer_title: true,
    company_size: true,
    industry: true,
    country: true,
    region: true,
    usage_duration: true,
    role_in_purchase: true,
    likelihood_to_recommend: true,
    ease_of_use: true,
    functionality: true,
    value: true,
    support: true,
    incentive_disclosed: true,
  })
  .extend({
    reviewer_name: z.string().trim().min(2, "Add the name to show on your review").max(120),
    title: z.string().trim().min(8, "Give your review a headline of at least 8 characters").max(200),
    pros: z.string().trim().min(40, "Tell us a little more: at least 40 characters").max(5000),
    cons: z.string().trim().min(40, "Tell us a little more: at least 40 characters").max(5000),
    usage_duration: z.enum(USAGE, { error: "Say how long you've used it" }),
    company_size: z.enum(COMPANY_SIZES, { error: "Pick your company size" }),
    genuine: z.literal("on", { error: "Confirm this review is your own honest experience" }),
    no_conflict: z.literal("on", { error: "Confirm you don't work for this vendor or a competitor" }),
  });
export type PublicReviewInput = z.infer<typeof publicReviewSchema>;
