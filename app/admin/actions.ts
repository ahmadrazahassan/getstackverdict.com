"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getStaffUser, requireStaff } from "@/lib/auth";
import { getProduct } from "@/lib/data";
import { reviewsTag } from "@/lib/reviews/public";
import { MAX_IMPORT_ROWS, importMetaSchema, reviewSchema, toRow, type ReviewInput } from "@/lib/reviews/schema";
import { createClient } from "@/lib/supabase/server";

export interface ActionState {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
}

/* ---------------- auth ---------------- */

const credentials = z.object({ email: z.email("Enter a valid email"), password: z.string().min(1, "Enter your password") });

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = credentials.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form" };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { ok: false, message: "Email or password is incorrect." };
  if (!(await getStaffUser())) {
    await supabase.auth.signOut();
    return { ok: false, message: "This account doesn't have admin access." };
  }
  redirect("/admin");
}

export async function sendMagicLink(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = z.email().safeParse(formData.get("email"));
  if (!email.success) return { ok: false, message: "Enter a valid email" };
  const h = await headers();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  const supabase = await createClient();
  // shouldCreateUser: false — the sign-in page never creates accounts
  const { error } = await supabase.auth.signInWithOtp({ email: email.data, options: { shouldCreateUser: false, emailRedirectTo: `${origin}/auth/callback?next=/admin` } });
  if (error) console.error("[supabase] magic link failed:", error.code, error.message);
  // Same answer either way, so the form can't be used to check which emails have accounts
  return { ok: true, message: "If that email belongs to an admin account, a sign-in link is on its way." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

/* ---------------- single review ---------------- */

const publishSchema = z.object({
  moderation: z.enum(["pending", "approved"]),
});

function fieldErrors(issues: z.core.$ZodIssue[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = String(i.path[0] ?? "form");
    out[k] ??= i.message;
  }
  return out;
}

export async function createReview(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff();
  const raw = Object.fromEntries(formData.entries());
  const review = reviewSchema.safeParse(raw);
  const source = publishSchema.safeParse(raw);
  if (!review.success || !source.success) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: { ...(review.success ? {} : fieldErrors(review.error.issues)), ...(source.success ? {} : fieldErrors(source.error.issues)) } };
  }
  if (!getProduct(review.data.product_slug)) return { ok: false, message: "Unknown product.", fieldErrors: { product_slug: "Unknown product" } };

  const supabase = await createClient();
  const now = new Date().toISOString();
  const { error } = await supabase.from("user_reviews").insert({
    ...toRow(review.data),
    source: "admin",
    moderation: source.data.moderation,
    published_at: source.data.moderation === "approved" ? now : null,
    created_by: user.id,
  });
  if (error) {
    console.error("[supabase] create review failed:", error.code, error.message);
    return { ok: false, message: error.code === "23505" ? "A review with this reference ID already exists for this product." : "Couldn't save the review. Please try again." };
  }
  updateTag(reviewsTag(review.data.product_slug));
  redirect(`/admin/reviews?saved=1`);
}

/* ---------------- moderation ---------------- */

const idSchema = z.uuid();

export async function moderateReview(formData: FormData) {
  await requireStaff();
  const id = idSchema.parse(formData.get("id"));
  const status = z.enum(["pending", "approved", "rejected"]).parse(formData.get("status"));
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_reviews")
    .update({ moderation: status, published_at: status === "approved" ? new Date().toISOString() : null })
    .eq("id", id)
    .select("product_slug")
    .single();
  if (error) throw new Error("Couldn't update the review.");
  updateTag(reviewsTag(data.product_slug));
}

export async function deleteReview(formData: FormData) {
  await requireStaff();
  const id = idSchema.parse(formData.get("id"));
  const supabase = await createClient();
  const { data, error } = await supabase.from("user_reviews").delete().eq("id", id).select("product_slug").single();
  if (error) throw new Error("Couldn't delete the review.");
  updateTag(reviewsTag(data.product_slug));
}

/* ---------------- bulk import ---------------- */

export interface ImportResult {
  ok: boolean;
  message: string;
  inserted: number;
  duplicates: number;
  invalid: { row: number; error: string }[];
  batchId?: string;
}

export async function importReviews(input: { meta: unknown; rows: Record<string, unknown>[] }): Promise<ImportResult> {
  const user = await requireStaff();
  const fail = (message: string): ImportResult => ({ ok: false, message, inserted: 0, duplicates: 0, invalid: [] });

  const meta = importMetaSchema.safeParse(input.meta);
  if (!meta.success) return fail(meta.error.issues[0]?.message ?? "Check the import settings.");
  if (!Array.isArray(input.rows) || input.rows.length === 0) return fail("The file has no rows to import.");
  if (input.rows.length > MAX_IMPORT_ROWS) return fail(`Import up to ${MAX_IMPORT_ROWS} rows at a time.`);

  // Re-validate every row on the server: the browser preview is a convenience, not a check.
  const valid: { row: number; data: ReviewInput }[] = [];
  const invalid: ImportResult["invalid"] = [];
  input.rows.forEach((raw, i) => {
    const parsed = reviewSchema.safeParse(raw);
    if (!parsed.success) invalid.push({ row: i + 2, error: parsed.error.issues[0]?.message ?? "Invalid row" });
    else if (!getProduct(parsed.data.product_slug)) invalid.push({ row: i + 2, error: `Unknown product "${parsed.data.product_slug}"` });
    else valid.push({ row: i + 2, data: parsed.data });
  });
  if (!valid.length) return { ...fail("No valid rows to import."), invalid };

  const supabase = await createClient();

  // Skip rows already imported (same product and reference ID), and repeats within the file
  const key = (product: string, ref: string) => `${product}|${ref}`;
  const refs = [...new Set(valid.map((v) => v.data.external_ref).filter((r): r is string => Boolean(r)))];
  const existing = new Set<string>();
  for (let i = 0; i < refs.length; i += 300) {
    const { data } = await supabase.from("user_reviews").select("product_slug, external_ref").in("external_ref", refs.slice(i, i + 300));
    data?.forEach((d) => d.external_ref && existing.add(key(d.product_slug, d.external_ref)));
  }
  let duplicates = 0;
  const seen = new Set<string>();
  const toInsert = valid.filter((v) => {
    const ref = v.data.external_ref;
    if (!ref) return true;
    const k = key(v.data.product_slug, ref);
    if (existing.has(k) || seen.has(k)) {
      duplicates++;
      return false;
    }
    seen.add(k);
    return true;
  });
  if (!toInsert.length) return { ok: true, message: "Every valid row was already imported.", inserted: 0, duplicates, invalid };

  const { data: batch, error: batchError } = await supabase
    .from("review_import_batches")
    .insert({ created_by: user.id, file_name: meta.data.file_name ?? null, attested: true, row_count: 0 })
    .select("id")
    .single();
  if (batchError || !batch) {
    console.error("[supabase] import batch failed:", batchError?.code, batchError?.message);
    return fail("Couldn't start the import. Please try again.");
  }

  const now = new Date().toISOString();
  let inserted = 0;
  for (let i = 0; i < toInsert.length; i += 250) {
    const chunk = toInsert.slice(i, i + 250).map((v) => ({
      ...toRow(v.data),
      source: "import",
      moderation: meta.data.moderation,
      published_at: meta.data.moderation === "approved" ? now : null,
      created_by: user.id,
      import_batch_id: batch.id,
    }));
    const { error } = await supabase.from("user_reviews").insert(chunk);
    if (error) {
      console.error("[supabase] import chunk failed:", error.code, error.message);
      // Roll back the whole batch so a half-finished import never goes live
      await supabase.from("review_import_batches").delete().eq("id", batch.id);
      return { ...fail(`Import stopped at rows ${toInsert[i].row}–${toInsert[Math.min(i + 249, toInsert.length - 1)].row} and was rolled back. Nothing was saved.`), invalid };
    }
    inserted += chunk.length;
  }
  await supabase.from("review_import_batches").update({ row_count: inserted }).eq("id", batch.id);

  new Set(toInsert.map((v) => v.data.product_slug)).forEach((slug) => updateTag(reviewsTag(slug)));
  return {
    ok: true,
    message: `Imported ${inserted} review${inserted === 1 ? "" : "s"}${meta.data.moderation === "pending" ? " (waiting for approval)" : " and published them"}.`,
    inserted,
    duplicates,
    invalid,
    batchId: batch.id,
  };
}

export async function undoImport(formData: FormData) {
  await requireStaff();
  const id = idSchema.parse(formData.get("id"));
  const supabase = await createClient();
  const { data: rows } = await supabase.from("user_reviews").select("product_slug").eq("import_batch_id", id);
  const { error } = await supabase.from("review_import_batches").delete().eq("id", id);
  if (error) throw new Error("Couldn't undo the import.");
  new Set((rows ?? []).map((r) => r.product_slug)).forEach((slug) => updateTag(reviewsTag(slug)));
}
