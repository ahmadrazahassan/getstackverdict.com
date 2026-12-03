import type { MarketCode } from "./types";

export const MARKET_COOKIE = "sv_market";
export const MARKET_SET_COOKIE = "sv_market_set";
export const CONSENT_KEY = "sv_consent_v1";

export const MARKETS: Record<MarketCode, { name: string; currency: "USD" | "CAD"; label: string }> = {
  US: { name: "United States", currency: "USD", label: "US (USD)" },
  CA: { name: "Canada", currency: "CAD", label: "Canada (CAD)" },
};

export function readMarketCookie(): MarketCode {
  if (typeof document === "undefined") return "US";
  const match = document.cookie.match(new RegExp(`(?:^|; )${MARKET_COOKIE}=([^;]*)`));
  return match?.[1] === "CA" ? "CA" : "US";
}

export function writeMarketCookie(market: MarketCode) {
  const oneYear = 60 * 60 * 24 * 365;
  document.cookie = `${MARKET_COOKIE}=${market}; path=/; max-age=${oneYear}; samesite=lax`;
  document.cookie = `${MARKET_SET_COOKIE}=1; path=/; max-age=${oneYear}; samesite=lax`;
}
