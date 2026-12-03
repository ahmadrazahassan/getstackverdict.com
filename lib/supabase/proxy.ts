import { createServerClient } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";
import type { Database } from "./database.types";
import { hasSupabasePublicEnv } from "./env";

/**
 * Keeps a signed-in visitor's Supabase session fresh. Called from the root proxy.ts.
 * Anonymous visitors (no sb- auth cookie) are skipped, so normal page views make no Supabase call.
 * getClaims() verifies the JWT against the project's JWKS and refreshes an expired session.
 */
export async function refreshSupabaseSession(request: NextRequest, response: NextResponse): Promise<NextResponse> {
  if (!hasSupabasePublicEnv()) return response;
  const hasAuthCookie = request.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));
  if (!hasAuthCookie) return response;

  const supabase = createServerClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Do not put code between client creation and this call: it is what refreshes the session cookies.
  await supabase.auth.getClaims();
  return response;
}
