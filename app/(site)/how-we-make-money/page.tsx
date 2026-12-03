import type { Metadata } from "next";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "How We Make Money",
  description: "GetStackVerdict may earn affiliate commissions from some vendors. Here's exactly how that works and why it never affects our rankings.",
  path: "/how-we-make-money",
});

const body = `
## The short version

${site.name} is free to use. We may earn money when a reader clicks through to a vendor and then buys, signs up or requests a demo. This is called affiliate marketing. **It never changes our scores, rankings or awards.**

## Who pays us

Some vendors run affiliate programs, directly or through networks such as Impact.com. When we take part in a vendor's program, our links to that vendor carry a tracking code, and the vendor may pay us a fee when a reader buys, signs up or requests a demo. Many of the products we review have no affiliate relationship at all, and we review them exactly the same way.

## What we never do

- Sell rankings, scores, awards or "best of" placements
- Let vendors review or approve our verdicts before publication
- Default our lists to "sponsored" sorting
- Hide a commercial relationship

## How you can tell

- A disclosure appears at the top of every page with vendor links.
- Outbound buttons say whose website you're going to.
- Links that may earn us a commission are marked as sponsored links in the page code (\`rel="sponsored"\`), following search engine guidelines.

## If we ever add sponsored placements

Any paid placement will be labeled **Sponsored** right on the unit, kept separate from our rankings, and never sorted above editorial picks by default.

## Questions

Email us at ${site.contactEmail}. For affiliate and partnership questions, email ${site.partnersEmail}.
`;

export default function HowWeMakeMoneyPage() {
  return <TextPage crumbs={[{ label: "How we make money" }]} eyebrow="Transparency" title="How we make money" lede="Plain answers about affiliate commissions, and the rules that keep them away from our rankings." updated="2026-12-01" body={body} />;
}
