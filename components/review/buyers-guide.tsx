import Image from "next/image";
import Link from "next/link";
import { CountryFlag, MarketFlags } from "@/components/brand/country-flag";
import { ArrowRight, Check, Clock, ListChecks, Warning } from "@/components/icons";
import { Markdown } from "@/components/mdx/markdown";
import { formatMonth } from "@/lib/format";
import type { Guide, MarketCode } from "@/lib/types";
import { GuideChecklist } from "./guide-checklist";
import { InlineMd } from "./inline-md";

/*
 * Buyer's guide. The editorial markdown is split at its "## " headings and each section is rendered by what it
 * is: numbered chapters, US and Canada sections side by side with their flags, feature lists as checklists,
 * vendor questions as an interactive checklist, and red flags as a warning list. The words are unchanged.
 */

type Kind = "chapter" | "country" | "checks" | "questions" | "redflags";

interface Part {
  id: string;
  title: string;
  body: string;
  kind: Kind;
  country?: MarketCode;
  /** Chapter about both countries (shown with both flags). */
  both?: boolean;
  items?: string[];
}

interface Block {
  id: string;
  title: string;
  parts: Part[];
  flags?: MarketCode[];
}

const COUNTRY_NAME: Record<MarketCode, string> = { US: "United States", CA: "Canada" };

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** The section's list items, or null when the section isn't purely a list. */
function listItems(body: string): string[] | null {
  const lines = body
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return null;
  const items = lines.map((l) => l.match(/^(?:[-*]|\d+\.)\s+(.*)$/)?.[1]);
  return items.every(Boolean) ? (items as string[]) : null;
}

function classify(title: string, body: string): Part {
  const items = listItems(body) ?? undefined;
  const base = { id: `guide-${slug(title)}`, title, body, items };
  const us = /^(US|United States)\b/i.test(title);
  const ca = /canad/i.test(title);
  if (us && !ca) return { ...base, kind: "country", country: "US" };
  if (ca && !/\bUS\b|United States/i.test(title)) return { ...base, kind: "country", country: "CA" };
  if (/questions to ask/i.test(title) && items) return { ...base, kind: "questions" };
  if (/red flags/i.test(title) && items) return { ...base, kind: "redflags" };
  if (/must-have|nice-to-have/i.test(title) && items) return { ...base, kind: "checks" };
  return { ...base, kind: "chapter", both: (us && ca) || /both countries|US and Canad/i.test(title) };
}

function parse(md: string): Block[] {
  const parts = md
    .split(/^## /m)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const nl = s.indexOf("\n");
      return classify((nl < 0 ? s : s.slice(0, nl)).trim(), nl < 0 ? "" : s.slice(nl + 1).trim());
    });
  const blocks: Block[] = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const next = parts[i + 1];
    if (p.kind === "country" && next?.kind === "country" && next.country !== p.country) {
      const pair = [p, next].sort((a, b) => (a.country === "US" ? -1 : b.country === "US" ? 1 : 0));
      blocks.push({ id: "guide-us-and-canada", title: "What changes between the US and Canada", parts: pair, flags: ["US", "CA"] });
      i++;
    } else {
      blocks.push({ id: p.id, title: p.title, parts: [p], flags: p.country ? [p.country] : p.both ? ["US", "CA"] : undefined });
    }
  }
  return blocks;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 font-body text-[16px] leading-[26px] text-ink-700">
          <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-blue-500" />
          <span>
            <InlineMd text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Body({ part }: { part: Part }) {
  return part.items ? <Bullets items={part.items} /> : <Markdown source={part.body} className="text-[16px] leading-[27px]" />;
}

function CountryCard({ part, showTitle }: { part: Part; showTitle: boolean }) {
  const c = part.country as MarketCode;
  return (
    <div className="rounded-lg border border-border bg-white">
      <div className="flex items-center gap-2.5 border-b border-border bg-surface-subtle px-5 py-3">
        <CountryFlag code={c} height={16} />
        <p className="font-ui text-[14px] font-semibold text-ink-900">{COUNTRY_NAME[c]}</p>
        {showTitle ? <p className="ml-auto truncate font-ui text-[12px] text-ink-500">{part.title}</p> : null}
      </div>
      <div className="p-5">
        <Body part={part} />
      </div>
    </div>
  );
}

function BlockContent({ block }: { block: Block }) {
  const [first] = block.parts;
  if (block.parts.length === 2) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {block.parts.map((p) => (
          <CountryCard key={p.id} part={p} showTitle />
        ))}
      </div>
    );
  }
  switch (first.kind) {
    case "country":
      return <CountryCard part={first} showTitle={false} />;
    case "questions":
      return <GuideChecklist items={first.items ?? []} title={first.title} />;
    case "redflags":
      return (
        <div className="rounded-lg border border-[#F2D4CF] bg-[#FFF8F6]">
          <p className="flex items-center gap-2 border-b border-[#F2D4CF] px-5 py-3 font-ui text-[13px] font-semibold text-[#9E2A2A]">
            <Warning size={16} weight="fill" aria-hidden /> Warning signs in a proposal or contract
          </p>
          <ul className="divide-y divide-[#F2D4CF]">
            {(first.items ?? []).map((t) => (
              <li key={t} className="flex items-start gap-3 px-5 py-3 font-body text-[16px] leading-6 text-ink-800">
                <Warning size={16} className="mt-1 shrink-0 text-danger" aria-label="Red flag" />
                <span>
                  <InlineMd text={t} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "checks":
      return (
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {(first.items ?? []).map((t) => (
            <li key={t} className="flex items-start gap-3 font-body text-[16px] leading-6 text-ink-700">
              <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-green-50 text-green-700">
                <Check size={12} weight="bold" />
              </span>
              <span>
                <InlineMd text={t} />
              </span>
            </li>
          ))}
        </ul>
      );
    default:
      return <Body part={first} />;
  }
}

export function BuyersGuide({ title, source, guides, updated, eyebrow = "Buyer's guide" }: { title: string; source: string; guides: Guide[]; updated: string; eyebrow?: string }) {
  const blocks = parse(source);
  const words = source.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));

  return (
    <div>
      <header>
        <p className="eyebrow text-blue-500">{eyebrow}</p>
        <h2 className="mt-2 font-display text-[26px] leading-8 font-semibold text-ink-900 md:text-[30px] md:leading-9">{title}</h2>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-ui text-[13px] text-ink-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} className="text-blue-500" aria-hidden /> {minutes} min read
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ListChecks size={15} className="text-blue-500" aria-hidden /> {blocks.length} section{blocks.length === 1 ? "" : "s"}
          </span>
          <span>Updated {formatMonth(updated)} by the GetStackVerdict Editorial Team</span>
        </p>
      </header>

      {blocks.length >= 3 ? (
        <nav aria-label="In this guide" className="mt-6 rounded-lg border border-border bg-surface-subtle px-5 py-4">
          <p className="font-ui text-[13px] font-semibold text-ink-900">In this guide</p>
          <ol className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {blocks.map((b, i) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="group flex items-start gap-3 font-ui text-[14px] leading-5 text-ink-700 hover:text-blue-500">
                  <span className="w-5 shrink-0 font-semibold text-ink-400 tabular group-hover:text-blue-500">{String(i + 1).padStart(2, "0")}</span>
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    {b.flags ? <MarketFlags markets={b.flags} height={10} /> : null}
                    {b.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <div className="mt-8 divide-y divide-border">
        {blocks.map((b, i) => (
          <article key={b.id} id={b.id} aria-labelledby={`${b.id}-h`} className="grid scroll-mt-28 gap-x-5 gap-y-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[44px_minmax(0,1fr)]">
            <span aria-hidden className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-blue-100 bg-blue-50 font-display text-[14px] font-semibold text-blue-600 tabular">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3 id={`${b.id}-h`} className="flex flex-wrap items-center gap-2.5 font-display text-[21px] leading-7 font-semibold tracking-[-0.01em] text-ink-900 md:text-[23px] md:leading-8">
                {b.title}
                {b.flags ? <MarketFlags markets={b.flags} height={13} /> : null}
              </h3>
              <div className="mt-4">
                <BlockContent block={b} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {guides.length ? (
        <div className="mt-12">
          <h3 className="font-display text-[19px] leading-6 font-semibold text-ink-900">Go deeper</h3>
          <p className="mt-1 font-ui text-[13px] text-ink-600">In-depth guides from our editors on the decisions above.</p>
          <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-white">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="group flex items-center gap-4 p-4 transition-colors hover:bg-surface-subtle sm:p-5">
                  <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border sm:h-[72px] sm:w-[112px]">
                    <Image src={g.image.src} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 eyebrow text-blue-500">
                      <MarketFlags markets={g.market === "ALL" ? ["US", "CA"] : [g.market]} height={10} />
                      Guide · {g.readMinutes} min read
                    </span>
                    <span className="mt-1 block font-display text-[16px] leading-6 font-semibold text-ink-900 group-hover:text-blue-500 sm:text-[17px]">{g.title}</span>
                    <span className="mt-0.5 line-clamp-2 block font-ui text-[13px] leading-5 text-ink-600 sm:line-clamp-1">{g.dek}</span>
                  </span>
                  <ArrowRight size={18} className="hidden shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500 sm:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
