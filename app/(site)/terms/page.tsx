import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { termsOfUse } from "@/lib/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use GetStackVerdict, including reviews, affiliate links and acceptable use.",
  path: "/terms",
});

export default function Page() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of Use"
      lede="The rules for using GetStackVerdict, writing reviews and relying on our research, in plain English."
      body={termsOfUse}
    />
  );
}
