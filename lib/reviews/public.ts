import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import type { Database } from "@/lib/supabase/database.types";

export interface PublicReview {
  id: string;
  overall: number;
  title: string;
  pros: string;
  cons: string;
  body: string | null;
  ratings: Record<string, number>;
  reviewerName: string | null;
  reviewerTitle: string | null;
  companySize: string | null;
  industry: string | null;
  country: "US" | "CA" | null;
  usage: string | null;
  verification: string;
  incentive: boolean;
  source: "site" | "admin" | "import";
  date: string | null;
}

export interface ReviewSummary {
  count: number;
  average: number;
  distribution: number[]; // index 0 = 1 star … index 4 = 5 stars
  reviews: PublicReview[];
}

export const reviewsTag = (slug: string) => `reviews:${slug}`;

/**
 * Approved reviews for one product. Cached and tagged so pages stay static; admin actions call
 * updateTag(reviewsTag(slug)) so changes appear immediately. Uses the publishable key without cookies:
 * Row Level Security only returns approved reviews to it.
 */
export async function getProductReviews(slug: string): Promise<ReviewSummary> {
  "use cache";
  cacheTag(reviewsTag(slug));
  cacheLife("hours");

  const empty: ReviewSummary = { count: 0, average: 0, distribution: [0, 0, 0, 0, 0], reviews: [] };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return empty;

  const db = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db
    .from("user_reviews")
    .select("id, overall, title, pros, cons, body, ratings, reviewer_name, reviewer_title, company_size, industry, country, usage_duration, verification, incentive_disclosed, source, reviewed_at, published_at, created_at")
    .eq("product_slug", slug)
    .eq("moderation", "approved")
    .order("reviewed_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(200);
  if (error || !data) {
    if (error) console.error("[supabase] reviews read failed:", error.code, error.message);
    return empty;
  }

  const distribution = [0, 0, 0, 0, 0];
  let total = 0;
  const reviews: PublicReview[] = data.map((r) => {
    const o = Number(r.overall);
    total += o;
    distribution[Math.min(4, Math.max(0, Math.round(o) - 1))]++;
    return {
      id: r.id,
      overall: o,
      title: r.title,
      pros: r.pros,
      cons: r.cons,
      body: r.body,
      ratings: (r.ratings ?? {}) as Record<string, number>,
      reviewerName: r.reviewer_name,
      reviewerTitle: r.reviewer_title,
      companySize: r.company_size,
      industry: r.industry,
      country: r.country === "US" || r.country === "CA" ? r.country : null,
      usage: r.usage_duration,
      verification: r.verification,
      incentive: r.incentive_disclosed,
      source: r.source as PublicReview["source"],
      date: r.reviewed_at ?? r.published_at ?? r.created_at,
    };
  });
  return { count: reviews.length, average: reviews.length ? Math.round((total / reviews.length) * 10) / 10 : 0, distribution, reviews };
}
