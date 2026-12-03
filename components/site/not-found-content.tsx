import Link from "next/link";
import { IllLost } from "@/components/brand/illustrations";
import { getCategories } from "@/lib/data";

/** 404 content. Rendered inside the public site chrome by app/(site)/not-found.tsx and app/not-found.tsx. */
export function NotFoundContent() {
  return (
    <section className="container-site flex flex-col items-center py-20 text-center">
      <IllLost className="h-40 w-auto" />
      <p className="mt-6 eyebrow text-blue-500">Error 404</p>
      <h1 className="mt-2 font-display text-[34px] leading-10 font-bold text-ink-900 md:text-[42px]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md font-body text-[17px] text-ink-600">
        It may have moved, or the link may be out of date. Try one of our most
        popular categories instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {getCategories().map((c) => (
          <Link
            key={c.slug}
            href={`/${c.slug}`}
            className="btn btn-secondary btn-sm"
          >
            <span>{c.name}</span>
          </Link>
        ))}
      </div>
      <Link href="/" className="btn btn-primary btn-lg mt-8">
        <span>Back to home</span>
      </Link>
    </section>
  );
}
