import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryTemplate } from "@/components/templates/category-template";
import { getCategories, getCategory } from "@/lib/data";
import { fitTitle, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getCategories()
    .filter((c) => c.canada)
    .map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ca/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c?.canada) return {};
  const meta = pageMetadata({
    title: fitTitle(`Best ${c.name} in Canada for ${site.editorialYear}: CAD Pricing Compared`, `Best ${c.name} in Canada (${site.editorialYear})`, `${c.shortName} Software in Canada (${site.editorialYear})`),
    description: `The best ${c.name.toLowerCase()} for Canadian businesses, with CAD pricing, GST/HST support and Québec considerations.`,
    path: `/ca/${c.slug}`,
  });
  meta.alternates = { canonical: `/ca/${c.slug}`, languages: { "en-US": `/${c.slug}`, "en-CA": `/ca/${c.slug}`, "x-default": `/${c.slug}` } };
  meta.openGraph = { ...meta.openGraph, locale: "en_CA" };
  return meta;
}

export default async function CanadaCategoryPage({ params }: PageProps<"/ca/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c?.canada) notFound();
  return <CategoryTemplate category={c} market="CA" />;
}
