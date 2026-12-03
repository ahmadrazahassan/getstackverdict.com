import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Finishes email sign-in links: exchanges the one-time code for a session cookie, then continues. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/admin";
  // Only allow same-site relative paths, so the link can't be used to redirect elsewhere
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/admin";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  const failure = next.startsWith("/admin") ? "/admin/login?error=link" : "/write-a-review?error=link";
  return NextResponse.redirect(new URL(failure, origin));
}
