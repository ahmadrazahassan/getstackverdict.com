import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle } from "@/components/icons";
import { Markdown } from "@/components/mdx/markdown";
import { FaqList } from "@/components/review/faq";
import { Byline } from "@/components/review/byline";
import { PageBar } from "@/components/site/page-bar";
import { CompareView } from "@/components/templates/compare-view";
import { getComparison, getComparisons, getProduct } from "@/lib/data";
import { CRITERIA } from "@/lib/scoring";
import { fitTitle, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getComparisons().map((c) => ({ pair: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const { pair } = await params;
  const c = getComparison(pair);
  if (!c) return {};
  const extra = " Compare pricing, features, pros and cons, and our verdict.";
  return pageMetadata({
    title: fitTitle(`${c.title}: Which Is Better in ${site.editorialYear}?`, `${c.title} (${site.editorialYear})`, c.title),
    description: c.dek.length + extra.length <= 160 ? c.dek + extra : c.dek,
    path: `/compare/${c.slug}`,
  });
}

export default async function ComparisonPage({ params }: PageProps<"/compare/[pair]">) {
  const { pair } = await params;
  const c = getComparison(pair);
  if (!c) notFound();
  const a = getProduct(c.a);
  const b = getProduct(c.b);
  if (!a || !b) notFound();

  const winsA = Object.values(c.winners).filter((w) => w === "a").length;
  const winsB = Object.values(c.winners).filter((w) => w === "b").length;

  return (
    <>
      <PageBar crumbs={[{ label: "Compare", href: "/compare" }, { label: c.title }]} />
      <section className="border-b border-border bg-white">
        <div className="container-site py-10">
          <p className="eyebrow text-blue-500">Head-to-head comparison</p>
          <h1 className="mt-3 font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">{c.title}</h1>
          <p className="mt-3 max-w-[70ch] font-body text-[18px] leading-[30px] text-ink-700">{c.dek}</p>
          <div className="mt-5">
            <Byline updated={c.lastUpdated} />
          </div>
        </div>
      </section>

      <div className="container-site max-w-[1160px] space-y-12 py-10">
        <section className="grid gap-4 md:grid-cols-2">
          {[
            { p: a, text: c.chooseA, wins: winsA },
            { p: b, text: c.chooseB, wins: winsB },
          ].map(({ p, text, wins }) => (
            <div key={p.slug} className="rounded-xl border border-border bg-surface-subtle p-6">
              <p className="eyebrow text-green-700">Choose {p.name} if…</p>
              <p className="mt-2 font-body text-[17px] leading-7 text-ink-800">{text}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-ink-700">
                <CheckCircle size={16} className="text-green-700" aria-hidden /> Wins {wins} of {CRITERIA.length} criteria
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Side by side</h2>
          <CompareView items={[a, b]} />
        </section>

        <section>
          <h2 className="font-display text-[28px] font-semibold text-ink-900">Our analysis</h2>
          <Markdown source={c.body} className="mt-2" />
        </section>

        <section>
          <h2 className="mb-4 font-display text-[28px] font-semibold text-ink-900">FAQs</h2>
          <FaqList faqs={c.faqs} />
        </section>
      </div>
    </>
  );
}
