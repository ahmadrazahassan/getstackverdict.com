"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface CompareItem {
  slug: string;
  name: string;
}

interface CompareState {
  items: CompareItem[];
  toggle: (item: CompareItem) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  max: number;
}

const CompareContext = createContext<CompareState | null>(null);
const STORAGE_KEY = "sv_compare_v1";
const MAX = 4;

function load(): CompareItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CompareItem[]).slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CompareItem[]>([]);

  useEffect(() => {
    setItems(load());
  }, []);

  const persist = useCallback((next: CompareItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: keep in memory */
    }
  }, []);

  const value = useMemo<CompareState>(
    () => ({
      items,
      max: MAX,
      has: (slug) => items.some((i) => i.slug === slug),
      toggle: (item) => {
        if (items.some((i) => i.slug === item.slug)) persist(items.filter((i) => i.slug !== item.slug));
        else if (items.length < MAX) persist([...items, item]);
      },
      remove: (slug) => persist(items.filter((i) => i.slug !== slug)),
      clear: () => persist([]),
    }),
    [items, persist],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareState {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used inside CompareProvider");
  return ctx;
}
