import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { doNotSell } from "@/lib/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Do Not Sell or Share My Personal Information",
  description: "GetStackVerdict doesn't sell or share personal information. How we honor Global Privacy Control and how to make a request.",
  path: "/do-not-sell-or-share",
});

export default function Page() {
  return (
    <LegalPage
      path="/do-not-sell-or-share"
      title="Do Not Sell or Share My Personal Information"
      lede="GetStackVerdict doesn't sell or share your personal information. Here's what that means, and how to make a request anyway."
      body={doNotSell}
    />
  );
}
