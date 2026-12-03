import { Suspense } from "react";
import { AdminSidebar, AdminUserMenu } from "@/components/admin/nav";

/** Admin app shell: fixed sidebar on desktop, top bar on small screens. No public website chrome. */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#F6F8FC] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <AdminSidebar
        account={
          <Suspense fallback={<div className="h-[68px] animate-pulse rounded-md bg-white/5" />}>
            <AdminUserMenu />
          </Suspense>
        }
      />
      <main id="main" className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
        <div className="mx-auto max-w-[1180px]">{children}</div>
      </main>
    </div>
  );
}
