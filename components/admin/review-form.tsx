"use client";

import { useActionState, useState } from "react";
import { type ActionState, createReview } from "@/app/admin/actions";
import { COMPANY_SIZES, RATING_KEYS, RATING_LABELS, USAGE, VERIFICATION, reviewSchema } from "@/lib/reviews/schema";

const initial: ActionState = { ok: false, message: "" };
const control = "mt-1.5 block w-full rounded-md border border-border-strong bg-white px-3 font-ui text-[14px] text-ink-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const VERIFICATION_LABEL: Record<(typeof VERIFICATION)[number], string> = {
  unverified: "Not verified",
  work_email: "Verified work email",
  linkedin: "Verified via LinkedIn",
  evidence: "Verified with proof of use (screenshot or invoice)",
};

function Field({ label, name, error, hint, children, required }: { label: string; name: string; error?: string; hint?: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="font-ui text-[13px] font-semibold text-ink-900">
        {label}
        {required ? <span className="text-[#9E2A2A]"> *</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 font-ui text-[12px] text-ink-500">{hint}</p> : null}
      {error ? <p className="mt-1 font-ui text-[12px] font-medium text-[#9E2A2A]">{error}</p> : null}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-border bg-white p-5 md:p-6">
      <legend className="px-1 font-display text-[17px] font-semibold text-ink-900">{title}</legend>
      <div className="mt-2 grid gap-4 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function ReviewForm({ products }: { products: { slug: string; name: string }[] }) {
  const [state, action, pending] = useActionState(createReview, initial);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const e = { ...(state.fieldErrors ?? {}), ...clientErrors };

  // Same schema as the server, checked before submitting so a mistake never clears the form
  function check(ev: React.FormEvent<HTMLFormElement>) {
    const raw = Object.fromEntries(new FormData(ev.currentTarget).entries());
    const errs: Record<string, string> = {};
    const r = reviewSchema.safeParse(raw);
    if (!r.success) for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message;
    setClientErrors(errs);
    if (Object.keys(errs).length) {
      ev.preventDefault();
      document.getElementById(Object.keys(errs)[0])?.focus();
    }
  }

  return (
    <form action={action} onSubmit={check} className="mt-6 max-w-[920px] space-y-6" noValidate>
      {Object.keys(clientErrors).length ? (
        <p role="alert" className="rounded-md border border-[#F2D4CF] bg-[#FFF5F4] px-4 py-2.5 font-ui text-[14px] text-[#9E2A2A]">
          Please fix the highlighted fields.
        </p>
      ) : null}
      {state.message && !state.ok ? (
        <p role="alert" className="rounded-md border border-[#F2D4CF] bg-[#FFF5F4] px-4 py-2.5 font-ui text-[14px] text-[#9E2A2A]">
          {state.message}
        </p>
      ) : null}

      <Section title="Review">
        <Field label="Product" name="product_slug" error={e.product_slug} required>
          <select id="product_slug" name="product_slug" defaultValue="" required className={`${control} h-10`}>
            <option value="" disabled>
              Choose a product
            </option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Overall rating (1–5)" name="overall" error={e.overall} required hint="Halves allowed, e.g. 4.5">
          <input id="overall" name="overall" type="number" min={1} max={5} step={0.5} required className={`${control} h-10`} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Review title" name="title" error={e.title} required>
            <input id="title" name="title" maxLength={200} required className={`${control} h-10`} placeholder="e.g. Fast month-end close, weak inventory" />
          </Field>
        </div>
        <Field label="Pros" name="pros" error={e.pros} required>
          <textarea id="pros" name="pros" rows={4} required className={`${control} py-2`} />
        </Field>
        <Field label="Cons" name="cons" error={e.cons} required>
          <textarea id="cons" name="cons" rows={4} required className={`${control} py-2`} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Full review (optional)" name="body" error={e.body}>
            <textarea id="body" name="body" rows={5} className={`${control} py-2`} />
          </Field>
        </div>
        {RATING_KEYS.map((k) => (
          <Field key={k} label={`${RATING_LABELS[k]} (1–5, optional)`} name={k} error={e[k]}>
            <input id={k} name={k} type="number" min={1} max={5} step={0.5} className={`${control} h-10`} />
          </Field>
        ))}
        <Field label="Likelihood to recommend (0–10, optional)" name="likelihood_to_recommend" error={e.likelihood_to_recommend}>
          <input id="likelihood_to_recommend" name="likelihood_to_recommend" type="number" min={0} max={10} step={1} className={`${control} h-10`} />
        </Field>
        <Field label="Date of review" name="reviewed_at" error={e.reviewed_at} hint="When the user gave the review">
          <input id="reviewed_at" name="reviewed_at" type="date" className={`${control} h-10`} />
        </Field>
      </Section>

      <Section title="Reviewer">
        <Field label="Display name" name="reviewer_name" error={e.reviewer_name} hint='Shown publicly. Use what they agreed to, e.g. "Sarah K."'>
          <input id="reviewer_name" name="reviewer_name" className={`${control} h-10`} />
        </Field>
        <Field label="Job title" name="reviewer_title" error={e.reviewer_title}>
          <input id="reviewer_title" name="reviewer_title" className={`${control} h-10`} placeholder="e.g. Controller" />
        </Field>
        <Field label="Company size" name="company_size" error={e.company_size}>
          <select id="company_size" name="company_size" defaultValue="" className={`${control} h-10`}>
            <option value="">Not given</option>
            {COMPANY_SIZES.map((s) => (
              <option key={s} value={s}>
                {s} employees
              </option>
            ))}
          </select>
        </Field>
        <Field label="Industry" name="industry" error={e.industry}>
          <input id="industry" name="industry" className={`${control} h-10`} placeholder="e.g. Construction" />
        </Field>
        <Field label="Country" name="country" error={e.country}>
          <select id="country" name="country" defaultValue="" className={`${control} h-10`}>
            <option value="">Not given</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
          </select>
        </Field>
        <Field label="State or province" name="region" error={e.region}>
          <input id="region" name="region" className={`${control} h-10`} />
        </Field>
        <Field label="How long they've used it" name="usage_duration" error={e.usage_duration}>
          <select id="usage_duration" name="usage_duration" defaultValue="" className={`${control} h-10`}>
            <option value="">Not given</option>
            {USAGE.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Role in the purchase" name="role_in_purchase" error={e.role_in_purchase}>
          <input id="role_in_purchase" name="role_in_purchase" className={`${control} h-10`} placeholder="e.g. Decision maker" />
        </Field>
      </Section>

      <Section title="Publishing">
        <Field label="Verification" name="verification" error={e.verification}>
          <select id="verification" name="verification" defaultValue="unverified" className={`${control} h-10`}>
            {VERIFICATION.map((v) => (
              <option key={v} value={v}>
                {VERIFICATION_LABEL[v]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Publish" name="moderation" error={e.moderation}>
          <select id="moderation" name="moderation" defaultValue="approved" className={`${control} h-10`}>
            <option value="approved">Publish now</option>
            <option value="pending">Save as pending (review later)</option>
          </select>
        </Field>
        <label className="flex items-start gap-2.5 self-end font-ui text-[13px] text-ink-800">
          <input type="checkbox" name="incentive_disclosed" className="mt-0.5 h-4 w-4 accent-[#0A65FC]" />
          The reviewer received an incentive (gift card, discount). This is disclosed on the review.
        </label>
      </Section>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="btn btn-blue btn-md disabled:opacity-60">
          <span>{pending ? "Saving…" : "Save review"}</span>
        </button>
        <p className="font-ui text-[12px] text-ink-500">Only add reviews from real users who agreed to be published.</p>
      </div>
    </form>
  );
}
