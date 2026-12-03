"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Shows a compact product bar once the hero (by id) scrolls out of view. */
export function StickyProductBar({ watchId, children, mobile }: { watchId: string; children: ReactNode; mobile: ReactNode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [watchId]);

  return (
    <>
      <div
        aria-hidden={!show}
        className={cn(
          "fixed inset-x-0 top-16 z-40 hidden border-b border-border bg-white/95 backdrop-blur transition-[opacity,transform] duration-200 lg:top-[72px] lg:block",
          show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4">{children}</div>
      </div>
      <div
        aria-hidden={!show}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white px-4 py-3 shadow-lg transition-transform duration-200 lg:hidden",
          show ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        {mobile}
      </div>
    </>
  );
}
