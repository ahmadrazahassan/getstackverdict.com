import { Analytics } from "@vercel/analytics/next";
import { SiteChrome } from "@/components/site/site-chrome";

/** Every public page: the website header, footer and site-wide widgets. The admin panel doesn't use this. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteChrome>{children}</SiteChrome>
      {/* Vercel Web Analytics: cookieless page-view counts. Public pages only, so admin visits aren't counted. */}
      <Analytics />
    </>
  );
}
