import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewForm } from "@/components/admin/review-form";
import { requireStaff } from "@/lib/auth";
import { products } from "@/lib/data";

export const metadata: Metadata = { title: "Add review" };

export default function NewReviewPage() {
  return (
    <>
      <h1 className="font-display text-[28px] leading-9 font-semibold text-ink-900">Add a review</h1>
      <p className="mt-1 max-w-[70ch] font-ui text-[14px] leading-5 text-ink-600">
        Add a genuine review a real user gave you, for example from a customer interview or survey.
      </p>
      <Suspense fallback={<div className="mt-6 h-[600px] animate-pulse rounded-lg border border-border bg-white" />}>
        <Guarded />
      </Suspense>
    </>
  );
}

async function Guarded() {
  await requireStaff();
  const options = [...products].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ slug: p.slug, name: p.name }));
  return <ReviewForm products={options} />;
}
