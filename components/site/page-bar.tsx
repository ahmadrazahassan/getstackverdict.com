import Link from "next/link";
import { Fragment } from "react";
import { jsonLd as toJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb bar, then the FTC disclosure strip (above any affiliate link). Trust links and the market switcher live in the header utility bar. */
export function PageBar({ crumbs = [], showDisclosure = true }: { crumbs?: Crumb[]; showDisclosure?: boolean }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.href ? `${site.url}${c.href}` : undefined })),
  };

  return (
    <>
      <div className="border-b border-border bg-white">
        <div className="container-site flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex flex-wrap items-center gap-1.5 font-ui text-[13px] text-ink-500">
              {all.map((c, i) => (
                <Fragment key={`${c.label}-${i}`}>
                  {i > 0 ? (
                    <li aria-hidden className="text-ink-300">
                      /
                    </li>
                  ) : null}
                  <li className="truncate">
                    {c.href && i < all.length - 1 ? (
                      <Link href={c.href} className="hover:text-blue-500">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current={i === all.length - 1 ? "page" : undefined} className="text-ink-800">
                        {c.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
        </div>
      </div>
      {showDisclosure ? (
        <div className="border-b border-border bg-surface-subtle">
          <p className="container-site py-2 font-ui text-[12px] leading-[18px] text-ink-600 md:text-[13px]">
            {site.disclosureShort}{" "}
            <Link href="/how-we-make-money" className="font-medium text-blue-500 underline underline-offset-2 hover:text-blue-600">
              Learn how we make money
            </Link>
            .
          </p>
        </div>
      ) : null}
      {crumbs.length > 0 ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }} /> : null}
    </>
  );
}
