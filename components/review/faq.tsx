import { AccordionItem } from "@/components/ui/accordion";
import { jsonLd } from "@/lib/seo";
import type { FAQ } from "@/lib/types";

export function FaqList({ faqs, withSchema = true }: { faqs: FAQ[]; withSchema?: boolean }) {
  if (faqs.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="border-t border-dashed border-ink-300">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} title={f.q} defaultOpen={i === 0}>
          <p>{f.a}</p>
        </AccordionItem>
      ))}
      {withSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} /> : null}
    </div>
  );
}
