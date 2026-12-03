import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { accessibilityStatement } from "@/lib/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "GetStackVerdict's commitment to WCAG 2.2 AA accessibility, what we've done, known limitations and how to give feedback.",
  path: "/accessibility",
});

export default function Page() {
  return (
    <LegalPage
      path="/accessibility"
      title="Accessibility Statement"
      lede="Our commitment to making GetStackVerdict usable for everyone, what we've done so far and how to tell us about a barrier."
      body={accessibilityStatement}
    />
  );
}
