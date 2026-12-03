"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { sendContact, type FormState } from "@/app/actions";
import { CheckCircle } from "@/components/icons";

const initial: FormState = { ok: false, message: "" };
const field = "mt-1.5 w-full rounded-md border border-border-strong bg-white px-3 font-ui text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-blue-500";

const TOPICS = ["correction", "review", "vendor", "partnership", "general"];

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const params = useSearchParams();
  const topicParam = params.get("topic") ?? "";
  const topic = TOPICS.includes(topicParam) ? topicParam : "general";
  const ref = params.get("ref");
  const safeRef = ref && /^[0-9a-f-]{36}$/i.test(ref) ? ref : null;
  const defaultMessage = topic === "review" && safeRef ? `Review ID: ${safeRef}

What's wrong with this review (for example, it's fake, written by the vendor or a competitor, or breaks the review guidelines):
` : undefined;
  if (state.ok) {
    return (
      <p role="status" className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-5 font-ui text-[15px] text-green-800">
        <CheckCircle size={22} className="shrink-0" aria-hidden /> {state.message}
      </p>
    );
  }
  return (
    <form action={action} className="space-y-5 rounded-xl border border-border bg-white p-6 md:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-ui text-[14px] font-semibold text-ink-900">
          Name
          <input name="name" required autoComplete="name" className={`${field} h-11`} />
        </label>
        <label className="block font-ui text-[14px] font-semibold text-ink-900">
          Email
          <input name="email" type="email" required autoComplete="email" className={`${field} h-11`} />
        </label>
      </div>
      <label className="block font-ui text-[14px] font-semibold text-ink-900">
        Topic
        <select name="topic" defaultValue={topic} className={`${field} h-11`}>
          <option value="correction">Report an error or correction</option>
          <option value="review">Report a user review</option>
          <option value="vendor">I represent a software vendor</option>
          <option value="partnership">Partnerships</option>
          <option value="general">General question</option>
        </select>
      </label>
      <label className="block font-ui text-[14px] font-semibold text-ink-900">
        Message
        <textarea name="message" required rows={6} defaultValue={defaultMessage} className={`${field} py-2.5`} placeholder="Tell us what you found, with a link if you have one." />
      </label>
      {state.message ? (
        <p role="alert" className="font-ui text-[14px] text-danger">
          {state.message}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn btn-blue btn-lg">
        <span>{pending ? "Sending…" : "Send message"}</span>
      </button>
    </form>
  );
}
