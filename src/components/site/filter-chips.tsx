"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ChipOption<K extends string> {
  key: K;
  label: string;
  count: number;
}

/** Row of toggle chips that filter a list (single selection). */
export function FilterChips<K extends string>({
  options,
  value,
  onChange,
  label,
  size = "chip",
  className,
}: {
  options: ChipOption<K>[];
  value: K;
  onChange: (key: K) => void;
  label: string;
  size?: "chip" | "chip-sm";
  className?: string;
}) {
  return (
    <fieldset className={cn("m-0 flex min-w-0 flex-wrap gap-2 border-0 p-0", className)}>
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <Button
          key={o.key}
          type="button"
          variant="chip"
          size={size}
          aria-pressed={o.key === value}
          onClick={() => onChange(o.key)}
        >
          {o.label}
          <span className="font-medium opacity-60">{o.count}</span>
        </Button>
      ))}
    </fieldset>
  );
}
