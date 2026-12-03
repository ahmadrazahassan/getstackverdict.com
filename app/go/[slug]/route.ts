import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getProduct } from "@/lib/data";
import { MARKET_COOKIE } from "@/lib/market-shared";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const PLACEMENTS = new Set([
  "listing_card",
  "hero",
  "sticky_rail",
  "mobile_bar",
  "award_block",
  "leaderboard",
  "compare_table",
  "pricing_card",
  "top_picks",
  "verdict",
  "alternatives",
  "shortlist",
]);
const BOT_RE = /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|headless/i;

/**
 * Outbound redirect: logs the click (hashed IP only) and sends the visitor to the
 * affiliate tracking link for their market when one is active, otherwise to the vendor site.
 * The click id is passed to Impact as subId1 so conversions can be matched back to pages.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/go/[slug]">) {
  const { slug } = await ctx.params;
  const product = getProduct(slug);
  if (!product) return NextResponse.redirect(new URL("/", request.url), 302);

  const placementRaw = request.nextUrl.searchParams.get("p") ?? "";
  const placement = PLACEMENTS.has(placementRaw) ? placementRaw : "unknown";
  const market = request.cookies.get(MARKET_COOKIE)?.value === "CA" ? "CA" : "US";
  const affiliate = product.affiliate?.[market];
  const useAffiliate = Boolean(affiliate?.active && affiliate.url);

  const ua = request.headers.get("user-agent") ?? "";
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const salt = process.env.IP_HASH_SALT ?? "dev-salt";
  const ipHash = ip ? createHash("sha256").update(`${salt}:${ip}`).digest("hex") : null;
  const referer = request.headers.get("referer");
  let refererHost: string | null = null;
  let pagePath: string | null = null;
  try {
    if (referer) {
      const u = new URL(referer);
      refererHost = u.host;
      pagePath = u.pathname;
    }
  } catch {
    /* ignore malformed referer */
  }

  let clickId: string | null = null;
  const db = getSupabaseAdmin();
  if (db) {
    const { data, error } = await db
      .from("outbound_clicks")
      .insert({
        product_slug: product.slug,
        is_affiliate: useAffiliate,
        page_path: pagePath,
        placement,
        market_code: market,
        geo_country: request.headers.get("x-vercel-ip-country"),
        geo_region: request.headers.get("x-vercel-ip-country-region"),
        device: /mobile/i.test(ua) ? "mobile" : "desktop",
        referrer_host: refererHost,
        ip_hash: ipHash,
        is_bot: BOT_RE.test(ua),
      })
      .select("id")
      .single();
    if (error) console.error("[supabase] click log failed:", error.code, error.message);
    clickId = data?.id ?? null;
  }

  let destination: URL;
  if (useAffiliate && affiliate) {
    destination = new URL(affiliate.url);
    if (clickId) destination.searchParams.set("subId1", clickId);
    destination.searchParams.set("subId2", placement);
    if (pagePath) destination.searchParams.set("subId3", pagePath.slice(0, 100));
  } else {
    destination = new URL(product.website);
    destination.searchParams.set("utm_source", "getstackverdict");
    destination.searchParams.set("utm_medium", "referral");
  }

  const res = NextResponse.redirect(destination, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return res;
}
