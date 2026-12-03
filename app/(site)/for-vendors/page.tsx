import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "For Software Vendors",
  description: "How vendors can submit product information, update pricing and request corrections. Listings are free and rankings are never for sale.",
  path: "/for-vendors",
});

const body = `
## Listings are free

We decide which products to review based on what US and Canadian buyers are evaluating. There's no fee to be reviewed, and no way to pay for a better score.

## How to help us stay accurate

- **Pricing and packaging changes:** send the new public pricing page, effective date, and any US/CAD differences.
- **Product updates:** release notes or documentation for significant new features.
- **Availability:** let us know if you start or stop selling in Canada, or add a French-language interface.

## Corrections

If you believe a review contains a factual error, contact us with a primary source. We'll review it promptly. We won't change opinions or scores on request, but we always fix facts.

## Affiliate and partnership programs

We may take part in vendors' affiliate programs, including through networks such as Impact.com. Affiliate relationships never affect our editorial decisions. See [How we make money](/how-we-make-money).
`;

export default function ForVendorsPage() {
  return (
    <TextPage crumbs={[{ label: "For vendors" }]} eyebrow="Vendors" title="For software vendors" lede="Help us keep your product information accurate. Listings are free, and rankings are never for sale." body={body}>
      <Link href="/contact" className="btn btn-blue btn-lg mt-8">
        <span>Contact the editorial team</span>
      </Link>
    </TextPage>
  );
}
