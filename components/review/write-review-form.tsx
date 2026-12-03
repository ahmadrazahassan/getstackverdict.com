"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { type ReviewFormState, sendReviewerLink, submitReview } from "@/app/(site)/write-a-review/actions";
import { CheckCircle, EnvelopeSimple, Star } from "@/components/icons";
import { COMPANY_SIZES, RATING_KEYS, RATING_LABELS, USAGE, publicReviewSchema } from "@/lib/reviews/schema";

const initial: ReviewFormState = { ok: false, message: "" };
const control =
  "mt-1.5 block w-full rounded-md border border-border-strong bg-white px-3 font-ui text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const STAR_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export interface ProductOption {
  slug: string;
  name: string;
}

function Field({ label, name, error, hint, children, required }: { label: string; name: string; error?: string; hint?: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="font-ui text-[14px] font-semibold text-ink-900">
        {label}
        {required ? <span className="text-[#9E2A2A]"> *</span> : <span className="font-normal text-ink-500"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 font-ui text-[12px] leading-5 text-ink-500">{hint}</p> : null}
      {error ? (
        <p id={`${name}-error`} className="mt-1 font-ui text-[12px] font-medium text-[#9E2A2A]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-border bg-white p-5 md:p-7">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-start gap-3">
        <span aria-hidden className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink-900 font-display text-[13px] font-semibold text-white tabular">
          {n}
        </span>
        <div>
          <p className="font-display text-[19px] leading-7 font-semibold text-ink-900">{title}</p>
          {hint ? <p className="font-ui text-[13px] text-ink-600">{hint}</p> : null}
        </div>
      </div>
      <div className="mt-5 grid gap-5">{children}</div>
    </fieldset>
  );
}

/** Accessible star picker: a radio group styled as stars. */
function StarInput({ name, label, required, error, size = 28 }: { name: string; label: string; required?: boolean; error?: string; size?: number }) {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div role="radiogroup" aria-labelledby={`${name}-label`} aria-describedby={error ? `${name}-error` : undefined} className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span id={`${name}-label`} className="min-w-[150px] font-ui text-[14px] font-semibold text-ink-900">
        {label}
        {required ? <span className="text-[#9E2A2A]"> *</span> : null}
      </span>
      <span className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <label key={i} className="cursor-pointer rounded-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500" onMouseEnter={() => setHover(i)}>
            <input id={i === 1 ? name : undefined} type="radio" name={name} value={i} checked={value === i} onChange={() => setValue(i)} className="sr-only" />
            <Star size={size} weight="fill" aria-hidden className={i <= shown ? "text-star" : "text-border-strong"} />
            <span className="sr-only">
              {i} star{i === 1 ? "" : "s"}, {STAR_WORDS[i]}
            </span>
          </label>
        ))}
      </span>
      <span className="w-20 font-ui text-[13px] text-ink-600" aria-hidden>
        {shown ? STAR_WORDS[shown] : ""}
      </span>
      {error ? (
        <p id={`${name}-error`} className="w-full font-ui text-[12px] font-medium text-[#9E2A2A]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Counter({ name, min }: { name: string; min: number }) {
  const [n, setN] = useState(0);
  return (
    <ReviewTextarea name={name} onLength={setN}>
      <span className={`font-ui text-[12px] tabular ${n >= min ? "text-green-800" : "text-ink-500"}`}>
        {n < min ? `${min - n} more characters needed` : `${n} characters`}
      </span>
    </ReviewTextarea>
  );
}

function ReviewTextarea({ name, onLength, children }: { name: string; onLength: (n: number) => void; children: React.ReactNode }) {
  return (
    <>
      <textarea id={name} name={name} rows={4} onChange={(e) => onLength(e.currentTarget.value.trim().length)} className={`${control} py-2.5 leading-6`} />
      <div className="mt-1 flex justify-end">{children}</div>
    </>
  );
}

export function WriteReviewForm({ products, defaultProduct, defaultName }: { products: ProductOption[]; defaultProduct?: string; defaultName?: string }) {
  const [state, action, pending] = useActionState(submitReview, initial);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [round, setRound] = useState(0);
  const [submittedRound, setSubmittedRound] = useState(-1);
  const e = submittedRound === round ? { ...(state.fieldErrors ?? {}), ...clientErrors } : clientErrors;

  if (state.ok && submittedRound === round) {
    return (
      <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-6 md:p-8">
        <CheckCircle size={32} weight="fill" className="text-green-700" aria-hidden />
        <p className="mt-3 font-display text-[22px] leading-8 font-semibold text-ink-900">Review submitted</p>
        <p className="mt-1 max-w-[60ch] font-body text-[16px] leading-7 text-ink-700">{state.message}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={() => setRound((r) => r + 1)} className="btn btn-blue btn-md">
            <span>Review another product</span>
          </button>
          <Link href="/review-guidelines" className="btn btn-secondary btn-md">
            <span>Read our review guidelines</span>
          </Link>
        </div>
      </div>
    );
  }

  function check(ev: React.FormEvent<HTMLFormElement>) {
    const raw = Object.fromEntries(new FormData(ev.currentTarget).entries());
    const errs: Record<string, string> = {};
    const r = publicReviewSchema.safeParse(raw);
    if (!r.success) for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message;
    if (!raw.overall) errs.overall = "Give an overall star rating";
    setClientErrors(errs);
    setSubmittedRound(round);
    if (Object.keys(errs).length) {
      ev.preventDefault();
      // Focus the first invalid field in page order
      const first = Array.from(ev.currentTarget.elements).find((el) => el instanceof HTMLElement && (el as HTMLInputElement).name in errs) as HTMLElement | undefined;
      first?.focus();
    }
  }

  return (
    <form key={round} action={action} onSubmit={check} className="space-y-6" noValidate>
      {Object.keys(e).length || (state.message && !state.ok && submittedRound === round) ? (
        <p role="alert" className="rounded-md border border-[#F2D4CF] bg-[#FFF5F4] px-4 py-3 font-ui text-[14px] text-[#9E2A2A]">
          {submittedRound === round && state.message && !state.ok ? state.message : "Please fix the highlighted fields."}
        </p>
      ) : null}

      <Step n={1} title="Which product are you reviewing?">
        <Field label="Product" name="product_slug" error={e.product_slug} required>
          <select id="product_slug" name="product_slug" defaultValue={defaultProduct ?? ""} className={`${control} h-11`}>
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
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="How long have you used it?" name="usage_duration" error={e.usage_duration} required>
            <select id="usage_duration" name="usage_duration" defaultValue="" className={`${control} h-11`}>
              <option value="" disabled>
                Choose one
              </option>
              {USAGE.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </Field>
          <Field label="Your role in choosing it" name="role_in_purchase" error={e.role_in_purchase}>
            <select id="role_in_purchase" name="role_in_purchase" defaultValue="" className={`${control} h-11`}>
              <option value="">Prefer not to say</option>
              <option>Decision maker</option>
              <option>Influenced the decision</option>
              <option>Day-to-day user</option>
              <option>Administrator</option>
            </select>
          </Field>
        </div>
      </Step>

      <Step n={2} title="Rate it" hint="Overall rating is required. The rest help other buyers compare.">
        <StarInput name="overall" label="Overall" required error={e.overall} size={32} />
        <div className="grid gap-3 border-t border-border pt-4">
          {RATING_KEYS.map((k) => (
            <StarInput key={k} name={k} label={RATING_LABELS[k]} error={e[k]} size={22} />
          ))}
        </div>
        <Field label="How likely are you to recommend it to a colleague? (0 to 10)" name="likelihood_to_recommend" error={e.likelihood_to_recommend}>
          <div id="likelihood_to_recommend" role="radiogroup" className="mt-2 grid grid-cols-11 gap-1">
            {Array.from({ length: 11 }, (_, i) => (
              <label key={i} className="cursor-pointer">
                <input type="radio" name="likelihood_to_recommend" value={i} className="peer sr-only" />
                <span className="flex h-9 items-center justify-center rounded-sm border border-border-strong font-ui text-[13px] font-semibold text-ink-700 tabular peer-checked:border-blue-500 peer-checked:bg-blue-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-300 hover:bg-surface-subtle">
                  {i}
                </span>
              </label>
            ))}
          </div>
          <div className="mt-1 flex justify-between font-ui text-[11px] text-ink-500">
            <span>Not likely</span>
            <span>Very likely</span>
          </div>
        </Field>
      </Step>

      <Step n={3} title="Tell other buyers about it" hint="Specific details help most: what you use it for, what saved you time, and what got in the way.">
        <Field label="Review headline" name="title" error={e.title} required>
          <input id="title" name="title" maxLength={200} placeholder="Sum up your experience in one line" className={`${control} h-11`} />
        </Field>
        <Field label="What do you like best?" name="pros" error={e.pros} required>
          <Counter name="pros" min={40} />
        </Field>
        <Field label="What do you dislike?" name="cons" error={e.cons} required>
          <Counter name="cons" min={40} />
        </Field>
        <Field label="Anything else buyers should know?" name="body" error={e.body} hint="For example: setup and onboarding, support, or how it fits a US or Canadian business.">
          <textarea id="body" name="body" rows={4} className={`${control} py-2.5 leading-6`} />
        </Field>
      </Step>

      <Step n={4} title="About you" hint="Shown with your review so readers can judge how relevant it is. Your email is never shown.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name to display" name="reviewer_name" error={e.reviewer_name} required hint="Your first name and last initial is fine, for example Sarah K.">
            <input id="reviewer_name" name="reviewer_name" defaultValue={defaultName} autoComplete="name" maxLength={120} className={`${control} h-11`} />
          </Field>
          <Field label="Job title" name="reviewer_title" error={e.reviewer_title}>
            <input id="reviewer_title" name="reviewer_title" autoComplete="organization-title" maxLength={120} placeholder="e.g. Controller" className={`${control} h-11`} />
          </Field>
          <Field label="Company size" name="company_size" error={e.company_size} required>
            <select id="company_size" name="company_size" defaultValue="" className={`${control} h-11`}>
              <option value="" disabled>
                Choose one
              </option>
              {COMPANY_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s} employees
                </option>
              ))}
            </select>
          </Field>
          <Field label="Industry" name="industry" error={e.industry}>
            <input id="industry" name="industry" maxLength={120} placeholder="e.g. Construction" className={`${control} h-11`} />
          </Field>
          <Field label="Country" name="country" error={e.country}>
            <select id="country" name="country" defaultValue="" className={`${control} h-11`}>
              <option value="">Prefer not to say</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
            </select>
          </Field>
          <Field label="State or province" name="region" error={e.region}>
            <input id="region" name="region" maxLength={80} placeholder="e.g. Ontario" className={`${control} h-11`} />
          </Field>
        </div>
      </Step>

      <Step n={5} title="Confirm and submit">
        <label className="flex items-start gap-3 font-ui text-[14px] leading-6 text-ink-800">
          <input id="incentive_disclosed" type="checkbox" name="incentive_disclosed" className="mt-1 h-4 w-4 shrink-0 accent-blue-500" />
          <span>I received a gift card, discount or other reward for writing this review. (We show this on your review.)</span>
        </label>
        <div className="space-y-3 border-t border-border pt-4">
          <label className="flex items-start gap-3 font-ui text-[14px] leading-6 text-ink-800">
            <input id="genuine" type="checkbox" name="genuine" aria-describedby={e.genuine ? "genuine-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-blue-500" />
            <span>
              This review is based on my own experience using the product and is my honest opinion. <span className="text-[#9E2A2A]">*</span>
            </span>
          </label>
          {e.genuine ? (
            <p id="genuine-error" className="pl-7 font-ui text-[12px] font-medium text-[#9E2A2A]">
              {e.genuine}
            </p>
          ) : null}
          <label className="flex items-start gap-3 font-ui text-[14px] leading-6 text-ink-800">
            <input id="no_conflict" type="checkbox" name="no_conflict" aria-describedby={e.no_conflict ? "no_conflict-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-blue-500" />
            <span>
              I don&apos;t work for, and I&apos;m not paid by, this vendor or a competitor. <span className="text-[#9E2A2A]">*</span>
            </span>
          </label>
          {e.no_conflict ? (
            <p id="no_conflict-error" className="pl-7 font-ui text-[12px] font-medium text-[#9E2A2A]">
              {e.no_conflict}
            </p>
          ) : null}
        </div>
        <p className="font-ui text-[13px] leading-5 text-ink-600">
          By submitting, you agree to our{" "}
          <Link href="/review-guidelines" className="font-semibold text-blue-500 hover:text-blue-600">
            review guidelines
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="font-semibold text-blue-500 hover:text-blue-600">
            terms
          </Link>
          . Every review is checked by a moderator before it&apos;s published.
        </p>
        <div>
          <button type="submit" disabled={pending} className="btn btn-blue btn-lg disabled:opacity-60">
            <span>{pending ? "Submitting…" : "Submit review"}</span>
          </button>
        </div>
      </Step>
    </form>
  );
}

export function ReviewerSignIn({ product, linkError }: { product?: string; linkError?: boolean }) {
  const [state, action, pending] = useActionState(sendReviewerLink, initial);
  if (state.ok) {
    return (
      <div role="status" className="rounded-lg border border-blue-100 bg-blue-50 p-6 md:p-8">
        <EnvelopeSimple size={32} className="text-blue-500" aria-hidden />
        <p className="mt-3 font-display text-[22px] leading-8 font-semibold text-ink-900">Check your inbox</p>
        <p className="mt-1 max-w-[60ch] font-body text-[16px] leading-7 text-ink-700">{state.message}</p>
        <p className="mt-3 font-ui text-[13px] text-ink-600">Didn&apos;t get it? Check your spam folder, or wait a minute and request a new link.</p>
      </div>
    );
  }
  return (
    <form action={action} className="rounded-lg border border-border bg-white p-6 md:p-8">
      <p className="font-display text-[22px] leading-8 font-semibold text-ink-900">First, confirm your email</p>
      <p className="mt-1 max-w-[60ch] font-body text-[16px] leading-7 text-ink-700">
        We&apos;ll email you a one-time sign-in link. There&apos;s no password, and your email address is never shown on your review. Confirming an email helps us stop fake and duplicate reviews.
      </p>
      {linkError ? <p className="mt-4 rounded-md bg-[#FFF5F4] px-3 py-2 font-ui text-[13px] text-[#9E2A2A]">That sign-in link has expired or was already used. Request a new one below.</p> : null}
      <input type="hidden" name="product" value={product ?? ""} />
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block flex-1 font-ui text-[14px] font-semibold text-ink-900">
          Email address
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={`${control} h-11`} />
        </label>
        <button type="submit" disabled={pending} className="btn btn-blue btn-lg shrink-0 disabled:opacity-60">
          <span>{pending ? "Sending…" : "Email me a link"}</span>
        </button>
      </div>
      {state.message ? (
        <p role="alert" className="mt-3 font-ui text-[13px] text-[#9E2A2A]">
          {state.message}
        </p>
      ) : null}
      <p className="mt-4 font-ui text-[12px] leading-5 text-ink-500">A work email helps, but any email you can open works.</p>
    </form>
  );
}
