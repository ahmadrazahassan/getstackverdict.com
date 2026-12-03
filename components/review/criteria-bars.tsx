import { CRITERIA } from "@/lib/scoring";
import type { Product } from "@/lib/types";

export function CriteriaBars({ product, withNotes = true }: { product: Product; withNotes?: boolean }) {
  return (
    <div className="divide-y divide-border rounded-lg border border-border bg-white">
      {CRITERIA.map((c) => {
        const s = product.scores[c.key];
        const note = product.scoreNotes[c.key];
        return (
          <div key={c.key} className="grid gap-2 px-4 py-3.5 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-6 sm:px-5">
            <div>
              <p className="font-ui text-[14px] font-semibold text-ink-900">{c.label}</p>
              <p className="font-ui text-[12px] text-ink-500">Weight {Math.round(c.weight * 100)}%</p>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <div className="relative h-2 flex-1 overflow-hidden rounded-xs bg-border">
                  <div className="score-fill absolute inset-y-0 left-0 rounded-xs bg-gradient-to-r from-blue-200 to-blue-500" style={{ width: `${s}%` }} />
                </div>
                <span className="w-10 text-right font-display text-[16px] font-semibold text-ink-900 tabular">{s}</span>
              </div>
              {withNotes && note ? <p className="mt-1.5 font-ui text-[13px] leading-5 text-ink-600">{note}</p> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Side-by-side criteria for 2–4 products (grouped bars). */
export function CriteriaCompare({ products }: { products: Product[] }) {
  const colors = ["bg-blue-500", "bg-green-400", "bg-ink-900", "bg-blue-300"];
  return (
    <div className="rounded-lg border border-border bg-white p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap gap-4">
        {products.map((p, i) => (
          <span key={p.slug} className="inline-flex items-center gap-2 font-ui text-[13px] font-medium text-ink-700">
            <span className={`h-2.5 w-2.5 rounded-[2px] ${colors[i]}`} /> {p.name}
          </span>
        ))}
      </div>
      <div className="space-y-4">
        {CRITERIA.map((c) => (
          <div key={c.key}>
            <p className="mb-1.5 font-ui text-[13px] font-semibold text-ink-900">{c.label}</p>
            <div className="space-y-1">
              {products.map((p, i) => (
                <div key={p.slug} className="flex items-center gap-2">
                  <div className="relative h-2 flex-1 overflow-hidden rounded-xs bg-border">
                    <div className={`score-fill absolute inset-y-0 left-0 rounded-xs ${colors[i]}`} style={{ width: `${p.scores[c.key]}%` }} />
                  </div>
                  <span className="w-8 text-right font-ui text-[12px] font-semibold text-ink-700 tabular">{p.scores[c.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer font-ui text-[13px] font-semibold text-blue-500">View data table</summary>
        <table className="mt-3 w-full font-ui text-[13px] tabular">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="py-2 pr-3 font-semibold">Criterion</th>
              {products.map((p) => (
                <th key={p.slug} className="py-2 pr-3 font-semibold">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CRITERIA.map((c) => (
              <tr key={c.key} className="border-b border-border">
                <td className="py-2 pr-3">{c.label}</td>
                {products.map((p) => (
                  <td key={p.slug} className="py-2 pr-3">
                    {p.scores[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
