"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitRegistration } from "@/app/actions/forms";
import { Button } from "@/components/ui/button";
import type { formCopy as FormCopy } from "@/content/pages/contact";
import { type RegistrationInput, registrationSchema } from "@/lib/schemas";

import { TextField } from "./text-field";

const isKey = (key: string): key is keyof RegistrationInput => key in registrationSchema.shape;

/** Workshop "Register interest" form (rendered inside the dialog). */
export function RegistrationForm({
  workshop,
  copy,
  submitLabel,
  successMessage,
}: {
  workshop: string;
  copy: typeof FormCopy;
  submitLabel: string;
  successMessage: string;
}) {
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();
  const form = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { workshop, name: "", email: "", organization: "", participants: "" },
  });

  function onSubmit(data: RegistrationInput) {
    startTransition(async () => {
      const result = await submitRegistration(data);
      if (result.ok) {
        setSent(true);
        return;
      }
      for (const [key, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0] && isKey(key)) form.setError(key, { message: messages[0] });
      }
      toast.error(result.error);
    });
  }

  if (sent) {
    return (
      <output className="flex flex-col gap-3 py-4">
        <span className="flex size-[52px] items-center justify-center rounded-full bg-ink text-[22px] text-paper">
          ✓
        </span>
        <p className="m-0 text-[17px] leading-[1.55]">{successMessage}</p>
      </output>
    );
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
      <TextField
        control={form.control}
        name="name"
        id="reg-name"
        label={copy.name.label}
        autoComplete="name"
        required
      />
      <TextField
        control={form.control}
        name="email"
        id="reg-email"
        label={copy.email.label}
        type="email"
        autoComplete="email"
        required
      />
      <TextField
        control={form.control}
        name="organization"
        id="reg-org"
        label={copy.organization.label}
        placeholder={copy.organization.placeholder}
        autoComplete="organization"
      />
      <TextField
        control={form.control}
        name="participants"
        id="reg-count"
        label={copy.participants.label}
        placeholder={copy.participants.placeholder}
        type="number"
        inputMode="numeric"
      />
      <Button type="submit" size="block" disabled={pending} className="mt-1 py-4">
        {submitLabel}
      </Button>
    </form>
  );
}
