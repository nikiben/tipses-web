"use server";

import { Resend } from "resend";
import * as z from "zod";

import { getFormContent, getOrganization } from "@/lib/content";
import { type FormResult, inquirySchema, registrationSchema } from "@/lib/schemas";

/**
 * Sends form submissions by email through Resend.
 *
 * Env:
 *  - RESEND_API_KEY      (required in production)
 *  - CONTACT_TO_EMAIL    defaults to the public contact address
 *  - CONTACT_FROM_EMAIL  must be on a domain verified in Resend
 */
async function deliver(subject: string, replyTo: string, lines: [string, string | undefined][]) {
  const text = lines
    .filter(([, v]) => v && v.length > 0)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const { email: publicEmail } = await getOrganization();
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[forms] RESEND_API_KEY not set — would send "${subject}":\n${text}`);
      return { ok: true } as const;
    }
    console.error("[forms] RESEND_API_KEY is not configured");
    return {
      ok: false,
      error: `We couldn’t send your message right now. Please email us at ${publicEmail}.`,
    } as const;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    // TODO: set CONTACT_FROM_EMAIL to an address on a Resend-verified tipses.ca domain.
    from: process.env.CONTACT_FROM_EMAIL ?? "TIPSES Website <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL ?? publicEmail,
    replyTo,
    subject,
    text,
  });

  if (error) {
    console.error("[forms] Resend error", error);
    return {
      ok: false,
      error: `We couldn’t send your message right now. Please try again or email us at ${publicEmail}.`,
    } as const;
  }
  return { ok: true } as const;
}

function invalid(error: z.ZodError): FormResult {
  return {
    ok: false,
    error: "Please check the highlighted fields.",
    fieldErrors: z.flattenError(error).fieldErrors,
  };
}

export async function submitInquiry(input: unknown): Promise<FormResult> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const d = parsed.data;
  const { interests } = await getFormContent();
  const interest = interests.find((o) => o.value === d.interest)?.title ?? d.interest;

  return deliver(`New inquiry: ${interest} — ${d.name}`, d.email, [
    ["Interest", interest],
    ["Name", d.name],
    ["Email", d.email],
    ["Organization", d.organization],
    ["Country", d.country],
    ["Message", d.message],
    ["Form", d.source === "home" ? "Home page" : "Contact page"],
  ]);
}

export async function submitRegistration(input: unknown): Promise<FormResult> {
  const parsed = registrationSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const d = parsed.data;

  return deliver(`Workshop interest: ${d.workshop} — ${d.name}`, d.email, [
    ["Workshop", d.workshop],
    ["Name", d.name],
    ["Email", d.email],
    ["Organization", d.organization],
    ["Participants", d.participants],
  ]);
}
