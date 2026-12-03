"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, readMarketCookie } from "@/lib/market-shared";

type Consent = { analytics: boolean; marketing: boolean; decidedAt: string };

function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

function writeConsent(c: Omit<Consent, "decidedAt">) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...c, decidedAt: new Date().toISOString() }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("sv:consent", { detail: c }));
}

export const OPEN_CONSENT_EVENT = "sv:open-consent";

/**
 * Consent banner. Canada (PIPEDA / Québec Law 25): non-essential cookies are OFF until the visitor opts in.
 * US: shown with equal-weight choices; Global Privacy Control is honored as an opt-out.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [isCanada, setIsCanada] = useState(false);

  useEffect(() => {
    setIsCanada(readMarketCookie() === "CA");
    const existing = readConsent();
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    if (!existing) {
      if (gpc) writeConsent({ analytics: false, marketing: false });
      else setVisible(true);
    }
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setCustom(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  if (!visible) return null;

  const decide = (a: boolean, m: boolean) => {
    writeConsent({ analytics: a, marketing: m });
    setVisible(false);
    setCustom(false);
  };

  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed bottom-3 left-3 z-[55] w-[calc(100%-24px)] max-w-[420px] rounded-lg border border-border bg-white p-5 shadow-lg md:bottom-5 md:left-5">
      <p className="font-display text-[18px] font-semibold text-ink-900">Your privacy choices</p>
      <p className="mt-2 font-ui text-[13px] leading-5 text-ink-600">
        We use strictly necessary cookies to run this site. With your permission we&apos;d also use analytics cookies to understand which reviews help readers.
        {isCanada ? " As a visitor from Canada, these stay off unless you turn them on." : ""} Read our{" "}
        <Link href="/cookies" className="text-blue-500 underline underline-offset-2">
          cookie policy
        </Link>
        .
      </p>
      {custom ? (
        <div className="mt-4 space-y-3 border-t border-border pt-4">
          {[
            { id: "essential", label: "Strictly necessary", desc: "Required for the site to work.", checked: true, disabled: true, set: () => {} },
            { id: "analytics", label: "Analytics", desc: "Helps us see which pages are useful.", checked: analytics, disabled: false, set: setAnalytics },
            { id: "marketing", label: "Marketing", desc: "Measures newsletter and campaign performance.", checked: marketing, disabled: false, set: setMarketing },
          ].map((row) => (
            <label key={row.id} className="flex items-start justify-between gap-4">
              <span>
                <span className="block font-ui text-[14px] font-semibold text-ink-900">{row.label}</span>
                <span className="block font-ui text-[12px] text-ink-500">{row.desc}</span>
              </span>
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[#0A65FC]" checked={row.checked} disabled={row.disabled} onChange={(e) => row.set(e.target.checked)} />
            </label>
          ))}
        </div>
      ) : null}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {custom ? (
          <>
            <button type="button" onClick={() => decide(false, false)} className="btn btn-secondary btn-md">
              <span>Reject all</span>
            </button>
            <button type="button" onClick={() => decide(analytics, marketing)} className="btn btn-blue btn-md">
              <span>Save choices</span>
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => decide(false, false)} className="btn btn-secondary btn-md">
              <span>Reject non-essential</span>
            </button>
            <button type="button" onClick={() => decide(true, true)} className="btn btn-blue btn-md">
              <span>Accept all</span>
            </button>
            <button type="button" onClick={() => setCustom(true)} className="col-span-2 h-9 rounded-md font-ui text-[13px] font-semibold text-blue-500 hover:bg-surface-subtle">
              Customize
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function CookiePreferencesLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="font-ui text-[13px] text-white/45 transition-colors hover:text-white">
      Cookie preferences
    </button>
  );
}
