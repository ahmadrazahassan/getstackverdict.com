import { NextResponse, type NextRequest } from "next/server";
import { MARKET_COOKIE, MARKET_SET_COOKIE } from "@/lib/market-shared";
import { refreshSupabaseSession } from "@/lib/supabase/proxy";

/**
 * 1. Sets the visitor's market (US/CA) from the edge geo header on first visit.
 *    Never redirects by IP: Googlebot and the visitor's own choice must win.
 * 2. Refreshes the Supabase auth session for signed-in visitors (anonymous visitors are skipped).
 */
export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request });
  const chosen = request.cookies.get(MARKET_SET_COOKIE)?.value === "1";
  const current = request.cookies.get(MARKET_COOKIE)?.value;
  if (!chosen && !current) {
    const country = request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry") ?? "";
    const market = country.toUpperCase() === "CA" ? "CA" : "US";
    response.cookies.set(MARKET_COOKIE, market, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return refreshSupabaseSession(request, response);
}

export const config = {
  matcher: ["/((?!api|go|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|txt|xml)$).*)"],
};
