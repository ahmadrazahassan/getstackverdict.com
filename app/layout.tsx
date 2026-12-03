import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import { nunitoSans, outfit, workSans } from "./fonts";
import "./globals.css";

/*
 * Root shell only: <html>, fonts and global styles. Each area brings its own chrome:
 *   app/(site)/layout.tsx  public website (header, footer, compare tray, cookie banner)
 *   app/admin/...          admin panel (its own sidebar, no public chrome)
 */

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Independent Business Software Reviews for the US & Canada`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
  formatDetection: { telephone: false },
  // Search Console and Bing Webmaster Tools ownership tags. Set the env vars in production; unset means no tag.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#1D1D1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${outfit.variable} ${workSans.variable} ${nunitoSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white">{children}</body>
    </html>
  );
}
