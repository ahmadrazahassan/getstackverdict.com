import type { Metadata } from "next";
import { Suspense } from "react";
import { EnvelopeSimple, Flag, Storefront } from "@/components/icons";
import { ContactForm } from "@/components/site/contact-form";
import { TextPage } from "@/components/templates/text-page";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact GetStackVerdict to report a correction, flag a user review, send vendor pricing updates or ask a question. We reply within two business days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <TextPage
      crumbs={[{ label: "Contact" }]}
      eyebrow="Get in touch"
      title="Contact GetStackVerdict"
      lede="Corrections, vendor updates or questions. Our editors read every message."
      aside={
        <div className="space-y-4 rounded-lg border border-border bg-surface-subtle p-6">
          {[
            { icon: <Flag size={22} aria-hidden />, t: "Corrections", d: "Spotted an error? Choose “Report an error” and include a source link." },
            { icon: <Flag size={22} aria-hidden />, t: "Report a review", d: "Think a user review is fake or breaks our guidelines? Use “Report” on the review, or choose “Report a user review”." },
            { icon: <Storefront size={22} aria-hidden />, t: "Vendors", d: "Send product and pricing updates. Listings are free." },
          ].map((x) => (
            <div key={x.t} className="flex gap-3">
              <span className="text-blue-500">{x.icon}</span>
              <div>
                <p className="font-ui text-[15px] font-semibold text-ink-900">{x.t}</p>
                <p className="font-ui text-[13px] leading-5 text-ink-600">{x.d}</p>
              </div>
            </div>
          ))}
          {[
            { t: "General questions", email: site.helloEmail },
            { t: "Corrections and support", email: site.contactEmail },
            { t: "Partnerships and vendors", email: site.partnersEmail },
          ].map((x) => (
            <div key={x.email} className="flex gap-3">
              <span className="text-blue-500">
                <EnvelopeSimple size={22} aria-hidden />
              </span>
              <div>
                <p className="font-ui text-[15px] font-semibold text-ink-900">{x.t}</p>
                <a href={`mailto:${x.email}`} className="font-ui text-[13px] leading-5 text-blue-500 hover:text-blue-600">
                  {x.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      }
    >
      <Suspense fallback={<div className="h-[520px] animate-pulse rounded-xl border border-border bg-surface-subtle" />}>
        <ContactForm />
      </Suspense>
    </TextPage>
  );
}
