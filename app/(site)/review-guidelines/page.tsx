import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Flag, PencilSimple, XCircle } from "@/components/icons";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Review Guidelines",
  description: "What we publish, what we reject, and how we moderate user reviews of business software on GetStackVerdict.",
  path: "/review-guidelines",
});

const body = `
## Who can write a review

Anyone who has used the product for their work. You confirm your email before writing, and each person can review a product once. You don't need to be the person who bought it: day-to-day users, administrators and accountants who work in it for clients all have useful things to say.

You can't review a product if you work for the vendor, a reseller or implementation partner of the vendor, or a direct competitor, or if you're paid to promote any of them.

## What a good review includes

- What you use the product for, and for how long.
- Specific things that worked well, and specific things that didn't.
- Setup, migration, support and pricing experiences, including surprises.
- Anything that matters for US or Canadian businesses, such as payroll tax filing, GST/HST, provincial rules, or USD and CAD billing.

## What we don't publish

- Reviews written by the vendor, its staff or partners, or by competitors.
- Reviews that weren't based on real use of the product.
- Reviews copied from another site, or written by AI and presented as personal experience.
- Duplicate reviews of the same product from the same person.
- Personal information about other people, including names of support staff.
- Hate speech, threats, harassment, profanity aimed at people, or sexual content.
- Advertising, referral codes, links to other products, or requests to contact you.
- Content about a legal dispute that's still in progress.
- Reviews that are only about a single interaction with a sales rep and not the product.

Negative reviews are welcome. We don't reject a review because it's critical, and vendors can't remove reviews they disagree with.

## Incentives

Some reviewers receive a small reward, such as a gift card, for their time. That's allowed only if the reward doesn't depend on what you say or what rating you give, and you must tell us. Reviews written for an incentive are labeled on the site. We never pay for positive reviews, and we don't let vendors offer rewards for positive reviews either.

## How moderation works

A person reads every review before it's published. We check it against these guidelines, look for signs of fake or coordinated reviews, and may contact you to confirm details. Most reviews are moderated within a few business days. If we can't publish your review, we'll explain why when we can.

We may correct obvious typos, but we don't rewrite your review or change your ratings.

## Verification badges

A badge such as "Verified work email" or "Verified proof of use" means our team confirmed that detail. Reviews without a badge are still moderated; they just haven't had that extra check.

## Reviews from other sources

Some reviews come from sources we have permission to publish, such as our own customer surveys. They meet the same guidelines and go through the same moderation. We never write reviews ourselves.

## User reviews and our Verdict Score

User reviews are shown separately and don't change our editorial Verdict Score. See [how we rate software](/methodology) for how scores are set.

## Reporting a review

If you think a review breaks these guidelines, use the "Report" link on the review, or [contact us](/contact?topic=review). Vendors can respond the same way. We investigate every report.
`;

export default function ReviewGuidelinesPage() {
  return (
    <TextPage
      crumbs={[{ label: "Review guidelines" }]}
      eyebrow="Trust and transparency"
      title="Review guidelines"
      lede="The rules every user review on GetStackVerdict follows, so buyers can trust what they read and reviewers know what to expect."
      updated="2026-11-30"
      body={body}
      aside={
        <>
          <div className="rounded-lg border border-border bg-white p-6">
            <p className="font-display text-[17px] font-semibold text-ink-900">At a glance</p>
            <ul className="mt-3 space-y-2">
              {["Real users only, one review per product", "Critical reviews are welcome", "Incentives must be disclosed", "A person moderates every review"].map((x) => (
                <li key={x} className="flex gap-2 font-ui text-[13px] leading-5 text-ink-700">
                  <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-green-600" aria-hidden /> {x}
                </li>
              ))}
              {["No vendor, partner or competitor reviews", "No paid or AI-written reviews"].map((x) => (
                <li key={x} className="flex gap-2 font-ui text-[13px] leading-5 text-ink-700">
                  <XCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-[#C2412D]" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/write-a-review" className="btn btn-blue btn-md w-full">
            <PencilSimple size={16} aria-hidden />
            <span>Write a review</span>
          </Link>
          <Link href="/contact?topic=review" className="btn btn-secondary btn-md w-full">
            <Flag size={16} aria-hidden />
            <span>Report a review</span>
          </Link>
        </>
      }
    />
  );
}
