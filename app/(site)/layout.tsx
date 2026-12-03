import { SiteChrome } from "@/components/site/site-chrome";

/** Every public page: the website header, footer and site-wide widgets. The admin panel doesn't use this. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
