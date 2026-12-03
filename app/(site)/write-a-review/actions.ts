"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getProduct } from "@/lib/data";
import { RATING_KEYS, publicReviewSchema } from "@/lib/reviews/schema";
import { createClient } from "@/lib/supabase/server";

export interface ReviewFormState {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
}

const linkSchema = z.object({
  email: z.email("Enter a valid email address"),
  product: z.string().trim().max(120).optional(),
});

/** Emails a one-time sign-in link. Creates the account on first use; no password needed. */
export async function sendReviewerLink(_prev: ReviewFormState, formData: FormData): Promise<ReviewFormState> {
  const parsed = linkSchema.safeParse({ email: formData.get("email"), product: formData.get("product") || undefined });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check your email address" };

  const product = parsed.data.product && getProduct(parsed.data.product) ? parsed.data.product : undefined;
  const h = await headers();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  const next = `/write-a-review${product ? `?product=${encodeURIComponent(product)}` : ""}`;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: { shouldCreateUser: true, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  if (error) {
    console.error("[supabase] reviewer link failed:", error.code, error.message);
    if (error.status === 429) return { ok: false, message: "Too many sign-in emails were requested. Please wait a few minutes and try again." };
    return { ok: false, message: "We couldn't send the email. Please try again." };
  }
  return { ok: true, message: `Check ${parsed.data.email} for a sign-in link. It opens this page so you can write your review.` };
}

function fieldErrors(issues: z.core.$ZodIssue[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

/** Saves a signed-in visitor's review as pending. Moderators approve it before it appears. */
export async function submitReview(_prev: ReviewFormState, formData: FormData): Promise<ReviewFormState> {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const uid = auth?.claims?.sub;
  if (!uid) return { ok: false, message: "Your sign-in has expired. Request a new link to continue." };

  const parsed = publicReviewSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error.issues) };
  const r = parsed.data;
  if (!getProduct(r.product_slug)) return { ok: false, message: "Pick a product from the list.", fieldErrors: { product_slug: "Pick a product from the list" } };

  const ratings = Object.fromEntries(RATING_KEYS.filter((k) => r[k] !== undefined).map((k) => [k, r[k] as number]));
  // Trust fields (source, verification, moderation, publishing) are also forced by a database trigger.
  const { error } = await supabase.from("user_reviews").insert({
    user_id: uid,
    source: "site",
    moderation: "pending",
    verification: "unverified",
    product_slug: r.product_slug,
    overall: Math.round(r.overall * 2) / 2,
    ratings,
    title: r.title,
    pros: r.pros,
    cons: r.cons,
    body: r.body ?? null,
    reviewer_name: r.reviewer_name,
    reviewer_title: r.reviewer_title ?? null,
    company_size: r.company_size,
    industry: r.industry ?? null,
    country: r.country ?? null,
    region: r.region ?? null,
    usage_duration: r.usage_duration,
    role_in_purchase: r.role_in_purchase ?? null,
    likelihood_to_recommend: r.likelihood_to_recommend ?? null,
    incentive_disclosed: r.incentive_disclosed,
    reviewed_at: new Date().toISOString().slice(0, 10),
  });
  if (error) {
    if (error.code === "23505") return { ok: false, message: "You've already reviewed this product. Each person can review a product once." };
    console.error("[supabase] submit review failed:", error.code, error.message);
    return { ok: false, message: "We couldn't save your review. Please try again." };
  }
  revalidatePath("/write-a-review");
  return { ok: true, message: `Thanks! Your review of ${getProduct(r.product_slug)?.name ?? "this product"} is with our moderators. We'll publish it once it passes our review guidelines, usually within a few business days.` };
}

export async function signOutReviewer() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/write-a-review");
}
