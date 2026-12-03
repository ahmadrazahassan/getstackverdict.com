import { Info } from "@/components/icons";
import type { PriceEstimate, Source } from "@/lib/types";

/** Third-party cost estimates for quote-only products. Always labeled as estimates. */
export function PriceEstimateBox({ estimate, productName }: { estimate: PriceEstimate; productName: string }) {
  return (
    <section className="overflow-hidden rounded-lg border border-border bg-white" aria-labelledby="price-estimate-title">
      <div className="border-b border-border bg-surface-subtle px-5 py-4">
        <p id="price-estimate-title" className="font-display text-[19px] font-semibold text-ink-900">
          What {productName} typically costs
        </p>
        <p className="mt-1 flex gap-2 font-ui text-[13px] leading-5 text-ink-600">
          <Info size={16} className="mt-0.5 shrink-0 text-blue-500" aria-hidden />
          <span>{estimate.summary}</span>
        </p>
      </div>
      <table className="w-full font-ui text-[14px] tabular">
        <caption className="sr-only">Estimated {productName} costs</caption>
        <tbody>
          {estimate.rows.map((r) => (
            <tr key={r.label} className="border-b border-border last:border-b-0">
              <th scope="row" className="w-1/2 px-5 py-3 text-left font-medium text-ink-700">
                {r.label}
              </th>
              <td className="px-5 py-3 font-semibold text-ink-900">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-border px-5 py-3">
        <SourceLinks sources={estimate.sources} label="Estimate sources" />
      </div>
    </section>
  );
}

export function SourceLinks({ sources, label = "Sources" }: { sources: Source[]; label?: string }) {
  if (!sources.length) return null;
  return (
    <div className="font-ui text-[12px] leading-5 text-ink-500">
      <span className="font-semibold text-ink-700">{label}: </span>
      {sources.map((s, i) => (
        <span key={s.url}>
          <a href={s.url} target="_blank" rel="nofollow noopener" className="text-blue-500 underline underline-offset-2 hover:text-blue-600">
            {s.label}
          </a>
          {i < sources.length - 1 ? " · " : ""}
        </span>
      ))}
    </div>
  );
}
