"use client";

import { useEffect, useState } from "react";
import { Heart } from "@/components/icons";
import { cn } from "@/lib/cn";

const KEY = "sv_saved_v1";

function read(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

/** Saves a product locally. Syncs to Supabase saved_products once accounts ship. */
export function SaveButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(read().includes(slug));
  }, [slug]);

  function toggle() {
    const list = read();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setSaved(next.includes(slug));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved` : `Save ${name}`}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors",
        saved ? "border-blue-200 bg-blue-50 text-blue-500" : "border-border-strong bg-white text-ink-600 hover:border-blue-500 hover:text-blue-500",
        className,
      )}
    >
      <Heart size={19} weight={saved ? "fill" : "regular"} aria-hidden />
    </button>
  );
}
