import type { Metadata } from "next";
import { Suspense } from "react";
import { IllFactCheck } from "@/components/brand/illustrations";
import { ShieldCheck } from "@/components/icons";
import { ctaLabel } from "@/components/review/affiliate-cta";
import { ShortlistWizard, type WizardProduct } from "@/components/shortlist/wizard";
import { PageBar } from "@/components/site/page-bar";
import { getCategories, products } from "@/lib/data";
import { overallScore } from "@/lib/scoring";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Get Your Software Shortlist in 2 Minutes",
  description: "Answer five questions and get the three best-fit products for your business, based on our independent scores.",
  path: "/shortlist",
});

export default function ShortlistPage() {
  const data: WizardProduct[] = products.map((p) => {
    const usPriced = p.plans.filter((pl) => pl.market === "US" && pl.amount !== null && pl.amount > 0).map((pl) => pl.amount as number);
    return {
      slug: p.slug,
      name: p.name,
      categories: p.categories,
      segments: p.segments,
      markets: p.markets,
      frenchUi: Boolean(p.frenchUi),
      score: overallScore(p),
      scores: p.scores,
      quote: p.pricingStatus === "quote",
      cheapestUsd: usPriced.length ? Math.min(...usPriced) : null,
      freeVersion: p.freeVersion,
      bestFor: p.bestFor,
      ctaLabel: ctaLabel(p),
    };
  });
  const cats = getCategories().map((c) => ({ slug: c.slug, name: c.name, description: c.description }));

  return (
    <>
      <PageBar crumbs={[{ label: "Shortlist" }]} />
      <div className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-14">
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm md:p-10">
          <h1 className="font-display text-[32px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[40px] md:leading-[48px]">Get your shortlist in 2 minutes</h1>
          <p className="mt-2 mb-8 font-body text-[17px] text-ink-600">Five quick questions. No sign-up, no sales calls.</p>
          <Suspense fallback={<div className="h-80 animate-pulse rounded-lg bg-surface-subtle" />}>
            <ShortlistWizard products={data} categories={cats} />
          </Suspense>
        </div>
        <aside className="space-y-4">
          <div className="rounded-lg border border-border bg-surface-subtle p-6">
            <IllFactCheck className="h-28 w-auto" />
            <p className="mt-3 font-display text-[18px] font-semibold text-ink-900">How matching works</p>
            <p className="mt-2 font-body text-[15px] leading-6 text-ink-700">We start from each product&apos;s Verdict Score, then adjust for your company size, country, budget and priorities. Every product is treated the same way.</p>
          </div>
          <p className="flex gap-2 font-ui text-[13px] leading-5 text-ink-600">
            <ShieldCheck size={18} className="shrink-0 text-green-700" aria-hidden /> Your answers are stored anonymously to improve recommendations. We don&apos;t ask for your email.
          </p>
        </aside>
      </div>
    </>
  );
}
