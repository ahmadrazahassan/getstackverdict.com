import { CanadaBanner } from "@/components/site/canada-banner";
import { CompareProvider } from "@/components/site/compare-context";
import { CompareTray } from "@/components/site/compare-controls";
import { CookieConsent } from "@/components/site/cookie-consent";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icon.svg`, email: site.contactEmail, founder: { "@type": "Person", name: site.owner.name, jobTitle: site.owner.role } },
    { "@type": "WebSite", name: site.name, url: site.url, inLanguage: "en-US" },
  ],
};

/** Public website chrome: header, footer, compare tray, cookie banner and organization schema. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <CompareProvider>
      <Header />
      <CanadaBanner />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <CompareTray />
      <CookieConsent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(orgJsonLd) }} />
    </CompareProvider>
  );
}
