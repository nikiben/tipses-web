import * as z from "zod";

export const interestValues = ["organization", "seminar", "individual", "partner"] as const;

const name = z.string().trim().min(1, "Please enter your name.").max(120);
const email = z.email("Please enter a valid email address.").max(200);
const optionalText = (max: number) => z.string().trim().max(max);

/** General inquiry — Home "Let’s work together" and /contact. */
export const inquirySchema = z.object({
  interest: z.enum(interestValues),
  name,
  email,
  organization: optionalText(160),
  country: optionalText(120),
  message: optionalText(5000),
  source: z.enum(["home", "contact"]),
});
export type InquiryInput = z.infer<typeof inquirySchema>;

/** Workshop "Register interest" modal. */
export const registrationSchema = z.object({
  workshop: z.string().trim().min(1).max(200),
  name,
  email,
  organization: optionalText(160),
  participants: z
    .string()
    .trim()
    .refine((v) => v === "" || (/^\d+$/.test(v) && Number(v) >= 1), "Enter a number of 1 or more."),
});
export type RegistrationInput = z.infer<typeof registrationSchema>;

export type FormResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[] | undefined> };
