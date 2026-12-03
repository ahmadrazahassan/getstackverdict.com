import Link from "next/link";
import { ProductLogo } from "@/components/brand/product-logo";
import { ArrowRight } from "@/components/icons";
import { CompareCheckbox } from "@/components/site/compare-controls";
import { SaveButton } from "@/components/site/save-button";
import { AccordionItem } from "@/components/ui/accordion";
import { overallScore } from "@/lib/scoring";
import type { Award, MarketCode, Product } from "@/lib/types";
import { AffiliateCTA } from "./affiliate-cta";
import { CriteriaBars } from "./criteria-bars";
import { PriceTag } from "./price-tag";
import { ProsCons } from "./pros-cons";
import { ScoreBar } from "./score";
import { CountryFlag } from "@/components/brand/country-flag";

export function AwardBlock({ award, product, market }: { award: Award; product: Product; market?: MarketCode }) {
  const slug = award.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section aria-labelledby={`award-${slug}`} className="scroll-mt-28">
      <h3 id={`award-${slug}`} className="font-display text-[24px] leading-8 font-semibold text-ink-900 md:text-[26px]">
        {award.label}
      </h3>
      <div className="mt-4 rounded-lg border border-border bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <ProductLogo name={product.name} logo={product.logo} size="lg" />
            <div>
              <Link href={`/reviews/${product.slug}`} className="font-display text-[22px] font-semibold text-ink-900 hover:text-blue-500">
                {product.name}
              </Link>
              <p className="font-ui text-[13px] text-ink-500">by {product.vendor.split(" (")[0]}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <SaveButton slug={product.slug} name={product.name} />
            <div className="flex flex-col items-end gap-1">
              <AffiliateCTA product={product} placement="award_block" />
              <CompareCheckbox slug={product.slug} name={product.name} />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-1">
          <span className="font-ui text-[14px] font-semibold text-ink-900">Verdict Score</span>
          <ScoreBar score={overallScore(product)} size="lg" className="max-w-md" />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
          <ProsCons pros={product.pros.slice(0, 3)} cons={product.cons.slice(0, 2)} prosTitle="Pros" consTitle="Cons" />
          <div className="rounded-lg bg-surface-subtle p-4">
            <PriceTag product={product} market={market} />
          </div>
        </div>

        <div className="mt-6 space-y-4 font-body text-[16px] leading-7 text-ink-700">
          <p>
            <strong className="font-ui text-ink-900">Why we chose it: </strong>
            {award.why}
          </p>
          <p>
            <strong className="font-ui text-ink-900">Who should use it: </strong>
            {award.whoFor}
          </p>
          <p>
            <strong className="font-ui text-ink-900">Who should skip it: </strong>
            {product.whoSkip[0]}
          </p>
        </div>

        <div className="mt-4">
          <AccordionItem title="Score breakdown">
            <CriteriaBars product={product} withNotes={false} />
          </AccordionItem>
          <AccordionItem title="Key features">
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f.name}>
                  <strong className="text-ink-900">{f.name}:</strong> {f.detail}
                </li>
              ))}
            </ul>
          </AccordionItem>
          <AccordionItem title="US and Canada notes">
            <p className="flex items-start gap-2.5">
              <CountryFlag code="US" height={11} className="mt-[6px]" />
              <span>{product.usNotes ?? "No US-specific notes."}</span>
            </p>
            <p className="mt-2 flex items-start gap-2.5">
              <CountryFlag code="CA" height={11} className="mt-[6px]" />
              <span>{product.caNotes ?? (product.markets.includes("CA") ? "Available in Canada." : "Not sold in Canada.")}</span>
            </p>
          </AccordionItem>
        </div>
        <Link href={`/reviews/${product.slug}`} className="mt-4 inline-flex items-center gap-1.5 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
          Read our full {product.name} review <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
