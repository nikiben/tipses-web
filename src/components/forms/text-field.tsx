"use client";

import { type Control, Controller, type FieldPath, type FieldValues } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  id: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  inputClassName?: string;
};

/** shadcn Field + Input/Textarea bound to react-hook-form via Controller. */
export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  id,
  placeholder,
  type = "text",
  autoComplete,
  inputMode,
  multiline,
  rows = 4,
  required,
  inputClassName,
}: Props<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {multiline ? (
            <Textarea
              {...field}
              id={id}
              rows={rows}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
              className={inputClassName}
            />
          ) : (
            <Input
              {...field}
              id={id}
              type={type}
              placeholder={placeholder}
              autoComplete={autoComplete}
              inputMode={inputMode}
              aria-required={required || undefined}
              aria-invalid={fieldState.invalid}
              className={cn(inputClassName)}
            />
          )}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
