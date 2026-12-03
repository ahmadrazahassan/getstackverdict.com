import type { Metadata } from "next";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy",
  description: "How GetStackVerdict keeps reviews independent and accurate: sourcing and dating facts, labeling how each review was researched, AI use, corrections and conflicts.",
  path: "/editorial-policy",
});

const body = `
## Independence

Our editorial team decides what we review, how it scores and what we recommend. Commercial relationships are handled separately and have no say in editorial decisions.

## Accuracy

Facts such as prices, plans, features and availability are checked against primary sources (vendor pricing pages, documentation and release notes) and dated. If we can't verify something, we don't publish it as fact.

## Honest testing labels

Every review states whether it's research-based, based on a guided vendor demo, or based on hands-on testing. We never imply hands-on experience we don't have.

## Use of AI tools

We may use AI tools to help organize research or draft structure. People verify every fact, write the verdicts and approve every page. We never publish AI-generated reviews presented as personal experience, and we never generate fake user reviews, quotes or ratings.

## Corrections

If you spot an error, contact us. Substantive corrections are made promptly and noted in the review's update history.

## Vendor contact

Vendors can submit product information and request factual corrections. They can't review verdicts before publication or pay to change them.

## Conflicts of interest

Team members disclose any financial interest in companies we cover and don't write about products where they have a conflict.
`;

export default function EditorialPolicyPage() {
  return <TextPage crumbs={[{ label: "Editorial policy" }]} eyebrow="Standards" title="Editorial policy" lede="The standards behind every review, score and recommendation we publish." updated="2026-11-28" body={body} />;
}
