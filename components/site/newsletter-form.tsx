"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribeNewsletter, type FormState } from "@/app/actions";
import { CheckCircle } from "@/components/icons";
import { readMarketCookie } from "@/lib/market-shared";
import { cn } from "@/lib/cn";

const initial: FormState = { ok: false, message: "" };

export function NewsletterForm({ tone = "light", source }: { tone?: "light" | "dark"; source: string }) {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);
  const [market, setMarket] = useState<"US" | "CA">("US");
  useEffect(() => setMarket(readMarketCookie()), []);
  const dark = tone === "dark";

  if (state.ok) {
    return (
      <p className={cn("flex items-start gap-2 font-ui text-[14px]", dark ? "text-green-300" : "text-green-700")} role="status">
        <CheckCircle size={20} className="shrink-0" aria-hidden /> {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="space-y-3" noValidate>
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="market" value={market} />
      <div className="flex gap-2">
        <label htmlFor={`nl-${source}`} className="sr-only">
          Work email
        </label>
        <input
          id={`nl-${source}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={cn(
            "h-11 min-w-0 flex-1 rounded-md border px-3 font-ui text-[15px] outline-none transition-colors",
            dark ? "border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:border-green-400" : "border-border-strong bg-white text-ink-900 placeholder:text-ink-400 focus:border-blue-500",
          )}
        />
        <button type="submit" disabled={pending} className="btn btn-primary btn-md h-11">
          <span>{pending ? "Subscribing…" : "Subscribe"}</span>
        </button>
      </div>
      <label className={cn("flex items-start gap-2 font-ui text-[12px] leading-[18px]", dark ? "text-white/60" : "text-ink-600")}>
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A65FC]" />
        <span>
          Yes, send me GetStackVerdict&apos;s monthly software briefing. I can unsubscribe at any time. See our{" "}
          <a href="/privacy" className="underline underline-offset-2">
            privacy policy
          </a>
          .
        </span>
      </label>
      {state.message && !state.ok ? (
        <p className={cn("font-ui text-[13px]", dark ? "text-red-300" : "text-danger")} role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
