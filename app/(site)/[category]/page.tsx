import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryTemplate } from "@/components/templates/category-template";
import { getCategories, getCategory } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  const meta = pageMetadata({ title: c.seoTitle, description: c.seoDescription, path: `/${c.slug}` });
  if (c.canada) meta.alternates = { canonical: `/${c.slug}`, languages: { "en-US": `/${c.slug}`, "en-CA": `/ca/${c.slug}`, "x-default": `/${c.slug}` } };
  return meta;
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  return <CategoryTemplate category={c} />;
}
