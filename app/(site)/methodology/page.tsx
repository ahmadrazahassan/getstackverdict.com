import type { Metadata } from "next";
import Link from "next/link";
import { IllFactCheck, IllPricing, IllTesting } from "@/components/brand/illustrations";
import { Markdown } from "@/components/mdx/markdown";
import { TextPage } from "@/components/templates/text-page";
import { CRITERIA, METHODOLOGY_VERSION } from "@/lib/scoring";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "How We Rate Software: Our Methodology",
  description: "How GetStackVerdict scores business software: nine weighted criteria, dated price checks, award rules and our update policy.",
  path: "/methodology",
});

const body = `
## The ${site.scoreName}

Every product gets a ${site.scoreName} from 0 to 100. It's a weighted average of nine criteria, each scored 0–100 against a written rubric. The weights are the same for every product in every category, and vendors can't pay to change them.

## How we gather evidence

Each review states its testing method at the top:

- **Research-based review**: built from vendor documentation, release notes, public pricing pages, help centers and product materials.
- **Guided vendor demo**: a live walkthrough with the vendor, where we drive the agenda.
- **Hands-on testing**: we use the product ourselves with realistic sample data for a North American reference company.

We never describe a review as hands-on unless it was.

## Price verification

- We record every published price with the date we checked it and a link to the source.
- Prices older than 90 days are flagged for a recheck.
- US prices are shown in USD. Canadian prices are shown in CAD only when the vendor publishes them; otherwise we say so.
- Quote-only products are labeled as quote-based. We don't guess at prices.

## User reviews

We publish only genuine reviews from real users, after moderation. Reviews come from users who submit them to us or from sources we have permission to publish, such as our own customer surveys, and every review shows the reviewer's name and whether they were verified. We never write reviews, never pay for positive ones, and never publish incentivized reviews without disclosure. User reviews are shown separately and don't change our Verdict Score. Until a product has user reviews, we say so plainly. Read our [review guidelines](/review-guidelines) for what we publish and reject.

## ${site.awardName} awards

An award goes to the highest-scoring product that fits a specific need (for example, "Best for Multi-Entity Finance"). Every award shows the reasoning. Awards are re-evaluated whenever we update a category.

## Updates and corrections

When something substantive changes (pricing, packaging, a major release), we update the review and log the change in its update history. Found an error? [Tell us](/contact) and we'll fix it, usually within two business days.
`;

export default function MethodologyPage() {
  return (
    <TextPage crumbs={[{ label: "Methodology" }]} eyebrow={`Methodology v${METHODOLOGY_VERSION}`} title="How we rate software" lede="One transparent method, applied the same way to every product, whether or not the vendor works with us." updated="2026-11-28">
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { Ill: IllTesting, t: "Research and testing" },
          { Ill: IllPricing, t: "Dated price checks" },
          { Ill: IllFactCheck, t: "Rubric-based review" },
        ].map(({ Ill, t }) => (
          <div key={t} className="rounded-lg border border-border bg-white p-5 text-center">
            <Ill className="mx-auto h-24 w-auto" />
            <p className="mt-3 font-ui text-[15px] font-semibold text-ink-900">{t}</p>
          </div>
        ))}
      </div>

      <h2 className="font-display text-[28px] font-semibold text-ink-900">The nine criteria</h2>
      <div className="mt-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[560px] font-ui text-[14px]">
          <thead className="bg-surface-subtle text-left">
            <tr className="border-b border-border">
              <th className="px-4 py-3 font-semibold">Criterion</th>
              <th className="px-4 py-3 font-semibold">Weight</th>
              <th className="px-4 py-3 font-semibold">What we measure</th>
            </tr>
          </thead>
          <tbody>
            {CRITERIA.map((c) => (
              <tr key={c.key} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3 font-semibold text-ink-900">{c.label}</td>
                <td className="px-4 py-3 tabular">{Math.round(c.weight * 100)}%</td>
                <td className="px-4 py-3 text-ink-700">{c.measures}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10">
        <Markdown source={body} />
      </div>
      <p className="mt-8 font-ui text-[14px] text-ink-600">
        See also: <Link href="/how-we-make-money" className="link font-medium">How we make money</Link> · <Link href="/editorial-policy" className="link font-medium">Editorial policy</Link>
      </p>
    </TextPage>
  );
}
