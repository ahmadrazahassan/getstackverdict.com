import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import type { Database } from "./database.types";
import { supabaseKey, supabaseUrl } from "./env";

/**
 * Supabase client for Server Components, Server Actions and Route Handlers.
 * Uses the publishable key plus the visitor's auth cookies, so Row Level Security applies as that visitor.
 * Create one per request (never share it between requests).
 *
 * `connection()` keeps all Supabase work at request time. Without it, Partial Prefetching can render the
 * cookie-based app shell ahead of the request, where the auth client's use of Date.now() is not allowed.
 */
export async function createClient() {
  await connection();
  const cookieStore = await cookies();
  return createServerClient<Database>(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component, which can't set cookies. The proxy refreshes sessions instead.
        }
      },
    },
  });
}
