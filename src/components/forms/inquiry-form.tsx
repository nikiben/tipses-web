"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { submitInquiry } from "@/app/actions/forms";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup } from "@/components/ui/radio-group";
import type { formCopy as FormCopy } from "@/content/pages/contact";
import type { InterestOption } from "@/content/types";
import { type InquiryInput, inquirySchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

import { FormSuccess } from "./form-success";
import { RadioCard } from "./radio-card";
import { TextField } from "./text-field";

const isInquiryKey = (key: string): key is keyof InquiryInput => key in inquirySchema.shape;

/**
 * Inquiry form.
 * - `compact` (home): interest as a native select, 4-row message.
 * - `full` (contact): interest as radio cards, country field, contextual placeholder.
 */
export function InquiryForm({
  variant,
  copy,
  interests,
}: {
  variant: "compact" | "full";
  copy: typeof FormCopy;
  interests: InterestOption[];
}) {
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();
  const full = variant === "full";
  const idp = `inq-${variant}`;

  const form = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      interest: "organization",
      name: "",
      email: "",
      organization: "",
      country: "",
      message: "",
      source: full ? "contact" : "home",
    },
  });

  const interest = useWatch({ control: form.control, name: "interest" });
  const messagePlaceholder = full
    ? (interests.find((o) => o.value === interest)?.messagePlaceholder ?? copy.message.placeholder)
    : copy.message.placeholder;

  function onSubmit(data: InquiryInput) {
    startTransition(async () => {
      const result = await submitInquiry(data);
      if (result.ok) {
        setSent(true);
        form.reset();
        return;
      }
      for (const [key, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0] && isInquiryKey(key)) form.setError(key, { message: messages[0] });
      }
      toast.error(result.error);
    });
  }

  if (sent) {
    return (
      <FormSuccess
        size={full ? "lg" : "md"}
        title={copy.successTitle}
        body={copy.successBody}
        resetLabel={copy.reset}
        onReset={() => setSent(false)}
      />
    );
  }

  const field = (
    name: "name" | "email" | "organization" | "country",
    extra?: Partial<React.ComponentProps<typeof TextField<InquiryInput>>>,
  ) => (
    <TextField
      control={form.control}
      name={name}
      id={`${idp}-${name}`}
      label={copy[name].label}
      placeholder={copy[name].placeholder}
      {...extra}
    />
  );

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn("flex flex-col", full ? "gap-[18px]" : "gap-4")}
    >
      {full && (
        <Controller
          name="interest"
          control={form.control}
          render={({ field: f }) => (
            <FieldSet className="m-0 gap-3 border-0 p-0">
              <legend className="mb-3 p-0 text-[13px] leading-[normal] font-semibold">
                {copy.interestLabel}
              </legend>
              <RadioGroup value={f.value} onValueChange={f.onChange} className="grid-fit-200 gap-2">
                {interests.map((o) => (
                  <RadioCard key={o.value} value={o.value} title={o.title} subtitle={o.subtitle} />
                ))}
              </RadioGroup>
            </FieldSet>
          )}
        />
      )}

      <div className={cn(full ? "grid-fit-200 gap-3.5" : "grid-fit-180 gap-4")}>
        {field("name", { autoComplete: "name", required: true })}
        {field("email", { type: "email", autoComplete: "email", required: true })}
      </div>

      {full ? (
        <div className="grid-fit-200 gap-3.5">
          {field("organization", { autoComplete: "organization" })}
          {field("country", { autoComplete: "country-name" })}
        </div>
      ) : (
        <>
          {field("organization", { autoComplete: "organization" })}
          <Controller
            name="interest"
            control={form.control}
            render={({ field: f, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${idp}-interest`}>{copy.interestLabel}</FieldLabel>
                <NativeSelect {...f} id={`${idp}-interest`} aria-invalid={fieldState.invalid}>
                  {interests.map((o) => (
                    <NativeSelectOption key={o.value} value={o.value}>
                      {o.title}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </>
      )}

      <TextField
        control={form.control}
        name="message"
        id={`${idp}-message`}
        label={copy.message.label}
        placeholder={messagePlaceholder}
        multiline
        rows={full ? 5 : 4}
      />

      <Button
        type="submit"
        size="block"
        disabled={pending}
        className={cn(full ? "py-[18px]" : "mt-1")}
      >
        {copy.submit}
      </Button>
    </form>
  );
}
