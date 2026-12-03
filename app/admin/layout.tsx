import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · GetStackVerdict Admin" },
  robots: { index: false, follow: false, nocache: true },
};

// Admin pages read the session on every request; skip instant-navigation validation for this segment.
export const instant = false;

/** The admin area has its own chrome (see (panel)/layout.tsx and login/page.tsx); none of the public website's. */
export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="flex min-h-dvh flex-1 flex-col bg-[#F6F8FC]">{children}</div>;
}
