import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface StaffUser {
  id: string;
  email: string;
  role: "editor" | "admin";
}

/**
 * Data access layer for the admin area. Verifies the Supabase session (JWT checked against the project's keys)
 * and the profile role. Returns null for anonymous visitors and non-staff users.
 * Call it in every admin page AND every admin server action: UI checks alone don't protect data.
 */
export async function getStaffUser(): Promise<StaffUser | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;
  const { data: profile } = await supabase.from("profiles").select("role").eq("user_id", claims.sub).maybeSingle();
  if (!profile || (profile.role !== "editor" && profile.role !== "admin")) return null;
  return { id: claims.sub, email: String(claims.email ?? ""), role: profile.role };
}

/** Redirects to the admin sign-in page unless the visitor is staff. */
export async function requireStaff(): Promise<StaffUser> {
  const user = await getStaffUser();
  if (!user) redirect("/admin/login");
  return user;
}
