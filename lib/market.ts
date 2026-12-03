import "server-only";
import { cookies } from "next/headers";
import type { MarketCode } from "./types";
import { MARKET_COOKIE } from "./market-shared";

/** Reads the visitor's market. Must be called inside a <Suspense> boundary. */
export async function getMarket(): Promise<MarketCode> {
  const store = await cookies();
  return store.get(MARKET_COOKIE)?.value === "CA" ? "CA" : "US";
}
