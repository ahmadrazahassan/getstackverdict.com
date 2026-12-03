import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CriteriaCompare } from "@/components/review/criteria-bars";
import { ProductCard } from "@/components/review/product-card";
import { ProductHeader } from "@/components/templates/product-header";
import { getProduct, products, requireProducts } from "@/lib/data";
import { overallScore } from "@/lib/scoring";
import { fitTitle, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[product]/alternatives">): Promise<Metadata> {
  const { product } = await params;
  const p = getProduct(product);
  if (!p) return {};
  return pageMetadata({
    title: fitTitle(`Best ${p.seoName ?? p.name} Alternatives ${site.editorialYear}`, `${p.seoName ?? p.name} Alternatives (${site.editorialYear})`),
    description: [
      `The best alternatives to ${p.name} for US and Canadian businesses, ranked by our Verdict Score, with real, dated pricing and who each one suits.`,
      `The best alternatives to ${p.name} for US and Canadian businesses, ranked by our Verdict Score with real, dated pricing.`,
    ].find((d) => d.length <= 160) ?? `The best ${p.name} alternatives, ranked with real pricing.`,
    path: `/reviews/${p.slug}/alternatives`,
  });
}

export default async function AlternativesPage({ params }: PageProps<"/reviews/[product]/alternatives">) {
  const { product } = await params;
  const p = getProduct(product);
  if (!p) notFound();
  const alts = requireProducts(p.alternatives).sort((a, b) => overallScore(b) - overallScore(a));

  return (
    <>
      <ProductHeader product={p} active="alternatives" h1={`${p.name} Alternatives`} />
      <div className="container-site max-w-[1100px] space-y-12 py-10">
        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Why people look beyond {p.name}</h2>
          <ul className="space-y-2">
            {p.cons.map((c) => (
              <li key={c} className="font-body text-[17px] leading-7 text-ink-700">
                • {c}
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Top {p.name} alternatives, ranked</h2>
          <div className="space-y-4">
            {alts.map((a, i) => (
              <ProductCard key={a.slug} product={a} rank={i + 1} />
            ))}
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Scores side by side</h2>
          <CriteriaCompare products={[p, ...alts].slice(0, 4)} />
        </section>
      </div>
    </>
  );
}
