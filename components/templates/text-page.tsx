import type { ReactNode } from "react";
import { Markdown } from "@/components/mdx/markdown";
import { PageBar, type Crumb } from "@/components/site/page-bar";
import { formatDate } from "@/lib/format";

/** Shared layout for trust and legal pages. */
export function TextPage({
  crumbs,
  eyebrow,
  title,
  lede,
  updated,
  body,
  aside,
  children,
  note,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lede?: string;
  updated?: string;
  body?: string;
  aside?: ReactNode;
  children?: ReactNode;
  note?: string;
}) {
  return (
    <>
      <PageBar crumbs={crumbs} showDisclosure={false} />
      <section className="border-b border-border bg-[linear-gradient(180deg,#F3F7FF_0%,#FFFFFF_100%)]">
        <div className="container-site py-12 md:py-14">
          {eyebrow ? <p className="eyebrow text-blue-500">{eyebrow}</p> : null}
          <h1 className="mt-3 max-w-3xl font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">{title}</h1>
          {lede ? <p className="mt-4 max-w-[64ch] font-body text-[19px] leading-[31px] text-ink-700">{lede}</p> : null}
          {updated ? <p className="mt-4 font-ui text-[13px] text-ink-500">Last updated {formatDate(updated)}</p> : null}
        </div>
      </section>
      <div className="container-site grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {note ? <p className="mb-6 rounded-md border border-dashed border-border-strong bg-surface-subtle px-4 py-3 font-ui text-[13px] text-ink-600">{note}</p> : null}
          {body ? <Markdown source={body} /> : null}
          {children}
        </div>
        {aside ? <aside className="space-y-4">{aside}</aside> : null}
      </div>
    </>
  );
}
