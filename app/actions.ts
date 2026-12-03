"use server";

import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export interface FormState {
  ok: boolean;
  message: string;
}

const newsletterSchema = z.object({
  email: z.email("Enter a valid work email."),
  consent: z.literal("on", { error: "Please confirm you'd like to receive our emails." }),
  source: z.string().max(80).optional(),
  market: z.enum(["US", "CA"]).optional(),
});

const CONSENT_TEXT =
  "Yes, send me GetStackVerdict's monthly software briefing. I can unsubscribe at any time.";

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    consent: formData.get("consent"),
    source: formData.get("source") ?? undefined,
    market: formData.get("market") ?? undefined,
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };

  const db = getSupabaseAdmin();
  if (db) {
    const { error } = await db.from("newsletter_subscribers").upsert(
      {
        email: parsed.data.email.toLowerCase(),
        market_code: parsed.data.market ?? null,
        consent_type: "express",
        consent_text: CONSENT_TEXT,
        source_path: parsed.data.source ?? null,
        unsubscribed_at: null,
      },
      { onConflict: "email" },
    );
    if (error) {
      console.error("[supabase] newsletter upsert failed:", error.code, error.message);
      return { ok: false, message: "Something went wrong on our side. Please try again." };
    }
  } else if (process.env.NODE_ENV === "production") {
    return { ok: false, message: "Signups are temporarily unavailable." };
  }
  return { ok: true, message: "You're on the list. Look for our next briefing in your inbox." };
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.email("Enter a valid email."),
  topic: z.enum(["correction", "review", "vendor", "partnership", "general"]),
  message: z.string().trim().min(20, "Please add a little more detail (20+ characters).").max(4000),
});

export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    message: formData.get("message"),
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const db = getSupabaseAdmin();
  if (db) {
    const { error } = await db.from("contact_messages").insert(parsed.data);
    if (error) {
      console.error("[supabase] contact insert failed:", error.code, error.message);
      return { ok: false, message: "Something went wrong on our side. Please try again." };
    }
  }
  return { ok: true, message: "Thanks. Our editors read every message and reply within two business days." };
}

const shortlistSchema = z.object({
  answers: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
  recommended: z.array(z.string()).max(5),
  market: z.enum(["US", "CA"]),
});

export async function saveShortlist(input: unknown): Promise<{ ok: boolean }> {
  const parsed = shortlistSchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  const db = getSupabaseAdmin();
  if (db) {
    const { error } = await db.from("shortlist_submissions").insert({
      answers: parsed.data.answers,
      recommended: parsed.data.recommended,
      market_code: parsed.data.market,
    });
    if (error) {
      console.error("[supabase] shortlist insert failed:", error.code, error.message);
      return { ok: false };
    }
  }
  return { ok: true };
}
