import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { privacyPolicy } from "@/lib/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How GetStackVerdict collects, uses and protects personal information, and the privacy rights of readers in the United States and Canada.",
  path: "/privacy",
});

export default function Page() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      lede="How we collect, use and protect personal information, and the choices you have. The short version: we collect very little, and we never sell it."
      body={privacyPolicy}
    />
  );
}
