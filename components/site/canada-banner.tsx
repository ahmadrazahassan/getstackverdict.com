"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "@/components/icons";
import { readMarketCookie } from "@/lib/market-shared";
import { CountryFlag } from "@/components/brand/country-flag";

const KEY = "sv_ca_banner_dismissed";

export function CanadaBanner() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(KEY) === "1";
    } catch {
      /* ignore */
    }
    setShow(readMarketCookie() === "CA" && !dismissed && !pathname.startsWith("/ca"));
  }, [pathname]);

  if (!show) return null;

  return (
    <div className="border-b border-blue-100 bg-blue-50">
      <div className="container-site flex items-center justify-between gap-3 py-2">
        <p className="flex items-center gap-2 font-ui text-[13px] text-ink-800">
          <CountryFlag code="CA" height={12} />
          Browsing from Canada? Prices are shown in CAD where vendors publish them.
          <Link href="/ca/accounting-software" className="hidden items-center gap-1 font-semibold text-blue-600 hover:underline sm:inline-flex">
            See Canada-specific picks <ArrowRight size={13} aria-hidden />
          </Link>
        </p>
        <button
          type="button"
          onClick={() => {
            try {
              window.localStorage.setItem(KEY, "1");
            } catch {
              /* ignore */
            }
            setShow(false);
          }}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-ink-600 hover:bg-blue-100"
          aria-label="Dismiss"
        >
          <X size={15} aria-hidden />
        </button>
      </div>
    </div>
  );
}
