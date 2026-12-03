import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForms } from "@/components/admin/login-forms";
import { Logo } from "@/components/brand/logo";
import { ArrowLeft, LockKey } from "@/components/icons";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main id="main" className="flex min-h-dvh flex-1 flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[400px]">
        <div className="flex items-center justify-center gap-2.5">
          <Logo />
          <span className="rounded-[4px] bg-ink-900 px-1.5 py-0.5 font-ui text-[10px] font-semibold tracking-[0.08em] text-white uppercase">Admin</span>
        </div>

        <div className="mt-8 rounded-xl border border-border bg-white p-6 shadow-[0_1px_2px_rgba(29,29,31,0.04),0_12px_32px_-12px_rgba(29,29,31,0.12)] sm:p-8">
          <span aria-hidden className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-500">
            <LockKey size={20} />
          </span>
          <h1 className="mt-4 font-display text-[24px] leading-8 font-semibold text-ink-900">Sign in to the admin panel</h1>
          <p className="mt-1 font-ui text-[14px] leading-5 text-ink-600">For GetStackVerdict editors and admins.</p>
          <Suspense fallback={<div className="mt-6 h-[260px] animate-pulse rounded-md bg-surface-subtle" />}>
            <LoginForms />
          </Suspense>
        </div>

        <p className="mt-6 text-center font-ui text-[13px] text-ink-500">
          <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-ink-600 hover:text-blue-500">
            <ArrowLeft size={13} aria-hidden /> Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
