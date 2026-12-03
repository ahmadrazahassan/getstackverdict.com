import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { Logo } from "@/components/brand/logo";
import { ArrowUpRight, SignOut } from "@/components/icons";
import { requireStaff } from "@/lib/auth";
import { AdminNavLinks } from "./nav-links";

export function AdminSidebar({ account }: { account: React.ReactNode }) {
  return (
    <aside className="sticky top-0 z-40 border-b border-white/10 bg-ink-900 text-white lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:px-5 lg:pt-6 lg:pb-5">
        <Link href="/admin" className="flex items-center gap-2.5 rounded-sm" aria-label="GetStackVerdict admin home">
          <Logo onDark size="sm" />
          <span className="rounded-[4px] bg-white/10 px-1.5 py-0.5 font-ui text-[10px] font-semibold tracking-[0.08em] text-white/80 uppercase">Admin</span>
        </Link>
        <form action={signOut} className="lg:hidden">
          <button type="submit" aria-label="Sign out" className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-white/15 px-2.5 font-ui text-[12px] font-semibold text-white/80 hover:bg-white/10">
            <SignOut size={13} aria-hidden /> Sign out
          </button>
        </form>
      </div>
      <div className="overflow-x-auto px-3 pb-3 lg:flex-1 lg:overflow-visible lg:pb-0">
        <AdminNavLinks />
      </div>
      <div className="hidden space-y-3 border-t border-white/10 p-4 lg:block">
        <Link href="/" target="_blank" className="flex items-center justify-between rounded-md px-2 py-1.5 font-ui text-[13px] text-white/60 transition-colors hover:bg-white/5 hover:text-white">
          View website <ArrowUpRight size={13} aria-hidden />
        </Link>
        {account}
      </div>
    </aside>
  );
}

/** Signed-in staff member + sign out. Also the guard for the whole panel: non-staff are redirected to sign in. */
export async function AdminUserMenu() {
  const user = await requireStaff();
  const initial = (user.email[0] ?? "A").toUpperCase();
  return (
    <div className="rounded-md bg-white/5 p-3">
      <div className="flex items-center gap-2.5">
        <span aria-hidden className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-500 font-display text-[14px] font-semibold text-white">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate font-ui text-[13px] font-semibold text-white" title={user.email}>
            {user.email}
          </p>
          <p className="font-ui text-[11px] text-white/50 capitalize">{user.role}</p>
        </div>
      </div>
      <form action={signOut} className="mt-3">
        <button type="submit" className="flex h-8 w-full items-center justify-center gap-1.5 rounded-sm border border-white/15 font-ui text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white">
          <SignOut size={13} aria-hidden /> Sign out
        </button>
      </form>
    </div>
  );
}
