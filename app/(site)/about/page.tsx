import type { Metadata } from "next";
import { EnvelopeSimple } from "@/components/icons";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About GetStackVerdict",
  description: `GetStackVerdict, founded by ${site.owner.name}, helps US and Canadian businesses choose accounting, ERP, payroll and HR software with transparent reviews.`,
  path: "/about",
});

const body = `
## Why we started ${site.name}

Choosing finance and HR software is expensive and hard to undo. Too many "best software" lists are sorted by who pays the most, show prices in the wrong currency, or ignore what's different about running a business in Canada. We built ${site.name} to fix that.

## What we cover

We focus on the software that runs the back office of small and mid-sized North American companies: accounting, ERP, payroll, HR, construction accounting and nonprofit fund accounting. More categories are in research.

## How we're different

- **One transparent method.** Nine criteria, published weights, the same for everyone.
- **Real, dated prices** in USD and CAD.
- **Honest labels** about how each review was researched.
- **Canada treated as a first-class market**, with GST/HST, CRA payroll and Québec considerations built in.

## Who runs ${site.name}

${site.name} was founded by **${site.owner.name}**, who owns and runs the site and is responsible for everything we publish. Every review follows our [published methodology](/methodology) and [editorial policy](/editorial-policy), and says how it was researched.

Questions: [${site.helloEmail}](mailto:${site.helloEmail}). Corrections: [${site.contactEmail}](mailto:${site.contactEmail}). Partnerships: [${site.partnersEmail}](mailto:${site.partnersEmail}). Or use our [contact form](/contact).
`;

const initials = site.owner.name
  .split(/\s+/)
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

export default function AboutPage() {
  return (
    <TextPage
      crumbs={[{ label: "About" }]}
      eyebrow="About us"
      title="Helping North American businesses choose software with confidence"
      body={body}
      aside={
        <div className="rounded-lg border border-border bg-white p-6">
          <p className="eyebrow text-blue-500">Founder</p>
          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-ink-900 font-display text-[20px] font-semibold text-white">
              {initials}
            </span>
            <div>
              <p className="font-display text-[19px] leading-6 font-semibold text-ink-900">{site.owner.name}</p>
              <p className="font-ui text-[14px] text-ink-600">
                {site.owner.role}, {site.name}
              </p>
            </div>
          </div>
          <a href={`mailto:${site.contactEmail}`} className="mt-5 flex items-center gap-2 border-t border-border pt-4 font-ui text-[14px] font-semibold text-blue-500 hover:text-blue-600">
            <EnvelopeSimple size={17} aria-hidden /> {site.contactEmail}
          </a>
        </div>
      }
    />
  );
}
