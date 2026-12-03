import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CostCalculator } from "@/components/charts/cost-calculator";
import { planCostSeries } from "@/lib/cost";
import { ArrowRight, Check } from "@/components/icons";
import { AffiliateCTA } from "@/components/review/affiliate-cta";
import { FaqList } from "@/components/review/faq";
import { PriceEstimateBox } from "@/components/review/price-estimate";
import { PlanCards, PricingComparison } from "@/components/review/pricing";
import { PRICING_GUIDES } from "@/lib/pricing-href";
import { ProductHeader } from "@/components/templates/product-header";
import { getProduct, products, requireProducts } from "@/lib/data";
import { fitTitle, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.filter((p) => !PRICING_GUIDES[p.slug]).map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[product]/pricing">): Promise<Metadata> {
  const { product } = await params;
  const p = getProduct(product);
  if (!p) return {};
  return pageMetadata({
    title: fitTitle(`${p.seoName ?? p.name} Pricing ${site.editorialYear}: Plans & Real Costs`, `${p.seoName ?? p.name} Pricing ${site.editorialYear}: Plans & Costs`, `${p.seoName ?? p.name} Pricing (${site.editorialYear})`),
    description: `${p.name} plans and prices for US and Canadian businesses, with what each plan includes, hidden costs and how it compares.`,
    path: `/reviews/${p.slug}/pricing`,
  });
}

export default async function PricingPage({ params }: PageProps<"/reviews/[product]/pricing">) {
  const { product } = await params;
  const p = getProduct(product);
  if (!p) notFound();
  const peers = [p, ...requireProducts(p.alternatives)].slice(0, 5);
  const planCost = planCostSeries(p);
  const isQuote = p.pricingStatus === "quote";

  const faqs = [
    ...p.faqs.filter((f) => /cost|price|pricing|free/i.test(f.q)),
    { q: `Does ${p.name} offer a free trial?`, a: p.freeTrial ? `Yes, ${p.name} offers a free trial. Check the vendor's site for the current length and terms.` : p.freeVersion ? `${p.name} offers a free version rather than a time-limited trial.` : p.demo ? `${p.name} offers a demo rather than a self-serve free trial.` : `We haven't confirmed a free trial for ${p.name}.` },
  ];

  return (
    <>
      <ProductHeader product={p} active="pricing" h1={`${p.name} Pricing`} />
      <div className="container-site max-w-[1100px] space-y-12 py-10">
        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">How {p.name} pricing works</h2>
          <p className="max-w-[72ch] font-body text-[17px] leading-7 text-ink-700">
            {isQuote
              ? `${p.vendor.split(" (")[0]} doesn't publish ${p.name} prices. Pricing is quoted based on the modules, users and (for multi-entity products) entities you need, and implementation is usually billed separately. Use the checklist below to get a comparable quote.`
              : `${p.name} uses ${p.pricingModel === "base_plus_person" ? "a monthly base fee plus a per-person fee" : p.pricingModel === "per_user" ? "per-user monthly pricing" : "tiered monthly plans"}. ${p.pricingNote ?? ""}`}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Plans</h2>
          <PlanCards product={p} />
          {p.priceEstimate ? <PriceEstimateBox estimate={p.priceEstimate} productName={p.name} /> : null}
        </section>

        {planCost ? (
          <CostCalculator
            kind="plans"
            subject={p.name}
            series={planCost.series}
            currency={planCost.currency}
            title={`What ${p.name} costs as you grow`}
            description={`Each ${p.name} plan at your team size, from its published list prices.`}
          />
        ) : null}

        {isQuote ? (
          <section className="rounded-xl border border-border bg-surface-subtle p-6 md:p-8">
            <h2 className="font-display text-[24px] font-semibold text-ink-900">Questions to ask before you sign</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                "What's included in the base subscription, and which modules cost extra?",
                "How are users priced (full, approver, view-only)?",
                "What will implementation cost, and who delivers it?",
                "What's the renewal increase cap, in writing?",
                "Are there entity, transaction or storage limits?",
                "Is pricing in USD or CAD for Canadian entities?",
              ].map((q) => (
                <li key={q} className="flex gap-2 font-ui text-[15px] text-ink-800">
                  <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-green-700" aria-hidden /> {q}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <AffiliateCTA product={p} placement="pricing_card" size="lg" />
            </div>
          </section>
        ) : null}

        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">How {p.name} pricing compares</h2>
          <PricingComparison products={peers} caption={`${p.name} pricing versus alternatives`} controls={false} showFacts={false} />
        </section>

        <section>
          <h2 className="mb-4 font-display text-[28px] font-semibold text-ink-900">Pricing FAQs</h2>
          <FaqList faqs={faqs} />
        </section>

        <Link href={`/reviews/${p.slug}`} className="inline-flex items-center gap-1.5 font-ui text-[15px] font-semibold text-blue-500">
          Read our full {p.name} review <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </>
  );
}
