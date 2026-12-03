import { Suspense, type ReactNode } from "react";
import { getMarket } from "@/lib/market";
import type { MarketCode } from "@/lib/types";

/**
 * Renders market-aware UI (USD vs CAD).
 * - With `force` (e.g. on /ca pages) it renders statically for that market.
 * - Otherwise it's a dynamic island: the static shell shows the US version and
 *   Canadian visitors get the CAD version streamed in.
 */
export function WithMarket({ children, force }: { children: (market: MarketCode) => ReactNode; force?: MarketCode }) {
  if (force) return <>{children(force)}</>;
  return (
    <Suspense fallback={children("US")}>
      <MarketInner render={children} />
    </Suspense>
  );
}

async function MarketInner({ render }: { render: (market: MarketCode) => ReactNode }) {
  const market = await getMarket();
  return <>{render(market)}</>;
}
