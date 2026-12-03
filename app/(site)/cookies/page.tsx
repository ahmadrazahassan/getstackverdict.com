import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { cookiePolicy } from "@/lib/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Every cookie and browser storage item GetStackVerdict uses, why, for how long, and how to control them.",
  path: "/cookies",
});

export default function Page() {
  return (
    <LegalPage
      path="/cookies"
      title="Cookie Policy"
      lede="Every cookie and browser storage item we use, why we use it and how long it lasts. We don't use advertising or analytics cookies."
      body={cookiePolicy}
    />
  );
}
