import Link from "next/link";
import { ArrowRight, EnvelopeSimple, FileText } from "@/components/icons";
import { Markdown, headingsOf } from "@/components/mdx/markdown";
import { TableOfContents } from "@/components/review/toc";
import { PageBar } from "@/components/site/page-bar";
import { LEGAL_DOCS, LEGAL_UPDATED } from "@/lib/data/legal";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

/** Layout for the legal documents: contents rail, the document, and links to the other policies. */
export function LegalPage({ path, title, lede, body }: { path: string; title: string; lede: string; body: string }) {
  const toc = headingsOf(body);
  const others = LEGAL_DOCS.filter((d) => d.href !== path);

  return (
    <>
      <PageBar crumbs={[{ label: "Legal" }, { label: title }]} showDisclosure={false} />
      <section className="border-b border-border bg-surface-subtle">
        <div className="container-site py-12 md:py-14">
          <p className="eyebrow text-blue-500">Legal</p>
          <h1 className="mt-3 max-w-3xl font-display text-[34px] leading-[40px] font-bold tracking-[-0.02em] text-ink-900 md:text-[44px] md:leading-[52px]">{title}</h1>
          <p className="mt-4 max-w-[64ch] font-body text-[19px] leading-[31px] text-ink-700">{lede}</p>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-ui text-[13px] text-ink-600">
            <span>
              <span className="font-semibold text-ink-900">Last updated:</span> {formatDate(LEGAL_UPDATED)}
            </span>
            <span>
              <span className="font-semibold text-ink-900">Questions:</span>{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-blue-500 hover:text-blue-600">
                {site.contactEmail}
              </a>
            </span>
          </p>
        </div>
      </section>

      <div className="container-site grid gap-x-14 gap-y-2 py-10 md:py-12 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside>{toc.length > 2 ? <TableOfContents items={toc} /> : null}</aside>

        <div className="min-w-0 max-w-[760px]">
          <Markdown source={body} />

          <section aria-labelledby="legal-more" className="mt-14 border-t border-border pt-8">
            <h2 id="legal-more" className="font-display text-[20px] font-semibold text-ink-900">
              Related policies
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {others.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="group flex h-full items-center justify-between gap-3 rounded-md border border-border bg-white px-4 py-3 transition-colors hover:border-blue-500">
                    <span className="flex items-center gap-2.5 font-ui text-[14px] font-semibold text-ink-900 group-hover:text-blue-500">
                      <FileText size={18} className="shrink-0 text-blue-500" aria-hidden />
                      {d.label}
                    </span>
                    <ArrowRight size={15} className="shrink-0 text-ink-400 group-hover:text-blue-500" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-4 rounded-lg border border-border bg-surface-subtle p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-ui text-[15px] font-semibold text-ink-900">Questions about this policy?</p>
                <p className="font-ui text-[13px] text-ink-600">
                  {site.owner.name}, {site.owner.role.toLowerCase()} of {site.name}, reads every message.
                </p>
              </div>
              <a href={`mailto:${site.contactEmail}`} className="btn btn-blue btn-md shrink-0">
                <EnvelopeSimple size={16} aria-hidden />
                <span>{site.contactEmail}</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
