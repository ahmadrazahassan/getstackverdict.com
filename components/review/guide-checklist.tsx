"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/icons";
import { InlineMd } from "./inline-md";

/** "Questions to ask every vendor" as a checklist the reader can tick off in a demo and copy into notes. */
export function GuideChecklist({ items, title }: { items: string[]; title: string }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const [copied, setCopied] = useState(false);
  const count = done.filter(Boolean).length;

  async function copy() {
    const text = `${title}\n${items.map((q, i) => `${i + 1}. ${q.replace(/\*\*/g, "")}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-4 py-3 sm:px-5">
        <p className="font-ui text-[13px] leading-5 text-ink-600">
          <span className="font-semibold text-ink-900 tabular">
            {count} of {items.length}
          </span>{" "}
          answered. Tick them off during each vendor demo.
        </p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-border-strong bg-white px-3 font-ui text-[13px] font-semibold text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900"
        >
          {copied ? <Check size={14} weight="bold" className="text-green-700" aria-hidden /> : <Copy size={14} aria-hidden />}
          {copied ? "Copied" : "Copy questions"}
        </button>
      </div>
      <ol className="divide-y divide-border">
        {items.map((q, i) => (
          <li key={q}>
            <button
              type="button"
              role="checkbox"
              aria-checked={done[i]}
              onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface-subtle sm:px-5"
            >
              <span
                aria-hidden
                className={`mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 transition-colors ${done[i] ? "border-blue-500 bg-blue-500 text-white" : "border-ink-300 bg-white"}`}
              >
                {done[i] ? <Check size={11} weight="bold" /> : null}
              </span>
              <span className="mt-px w-4 shrink-0 font-ui text-[13px] font-semibold text-ink-400 tabular">{i + 1}</span>
              <span className={`font-body text-[16px] leading-6 ${done[i] ? "text-ink-500 line-through decoration-ink-300" : "text-ink-800"}`}>
                <InlineMd text={q} />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
