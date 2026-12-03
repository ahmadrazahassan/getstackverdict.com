"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { type ActionState, sendMagicLink, signIn } from "@/app/admin/actions";

const initial: ActionState = { ok: false, message: "" };
const input = "mt-1.5 block h-11 w-full rounded-md border border-border-strong bg-white px-3 font-ui text-[15px] text-ink-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export function LoginForms() {
  const params = useSearchParams();
  const [mode, setMode] = useState<"password" | "link">("password");
  const [pwState, pwAction, pwPending] = useActionState(signIn, initial);
  const [linkState, linkAction, linkPending] = useActionState(sendMagicLink, initial);
  const linkError = params.get("error") === "link";

  return (
    <div className="mt-6">
      {linkError ? <p className="mb-4 rounded-md bg-[#FFF5F4] px-3 py-2 font-ui text-[13px] text-[#9E2A2A]">That sign-in link has expired or was already used. Request a new one.</p> : null}

      {mode === "password" ? (
        <form action={pwAction} className="space-y-4">
          <label className="block font-ui text-[13px] font-semibold text-ink-900">
            Email
            <input name="email" type="email" autoComplete="username" required className={input} />
          </label>
          <label className="block font-ui text-[13px] font-semibold text-ink-900">
            Password
            <input name="password" type="password" autoComplete="current-password" required className={input} />
          </label>
          {pwState.message ? (
            <p role="alert" className="font-ui text-[13px] text-[#9E2A2A]">
              {pwState.message}
            </p>
          ) : null}
          <button type="submit" disabled={pwPending} className="btn btn-blue btn-md w-full disabled:opacity-60">
            <span>{pwPending ? "Signing in…" : "Sign in"}</span>
          </button>
        </form>
      ) : (
        <form action={linkAction} className="space-y-4">
          <label className="block font-ui text-[13px] font-semibold text-ink-900">
            Email
            <input name="email" type="email" autoComplete="username" required className={input} />
          </label>
          {linkState.message ? (
            <p role="status" className={`font-ui text-[13px] ${linkState.ok ? "text-green-800" : "text-[#9E2A2A]"}`}>
              {linkState.message}
            </p>
          ) : null}
          <button type="submit" disabled={linkPending} className="btn btn-blue btn-md w-full disabled:opacity-60">
            <span>{linkPending ? "Sending…" : "Email me a sign-in link"}</span>
          </button>
        </form>
      )}

      <button type="button" onClick={() => setMode(mode === "password" ? "link" : "password")} className="mt-4 w-full text-center font-ui text-[13px] font-semibold text-blue-500 hover:text-blue-600">
        {mode === "password" ? "No password? Email me a sign-in link instead" : "Sign in with a password instead"}
      </button>
    </div>
  );
}
