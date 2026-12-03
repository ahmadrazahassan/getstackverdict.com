import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

let client: SupabaseClient<Database> | null | undefined;

/**
 * Server-only Supabase client using the SECRET key (bypasses Row Level Security).
 * Used for writes the public must never make directly: newsletter, contact, shortlist and click logs.
 * Returns null when Supabase isn't configured, so the site still runs without it.
 * The "server-only" import makes the build fail if this file is ever pulled into browser code.
 */
export function getSupabaseAdmin(): SupabaseClient<Database> | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  client = url && key ? createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }) : null;
  return client;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}
