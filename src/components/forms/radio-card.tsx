"use client";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/** Selectable card used inside shadcn <RadioGroup> (contact "I’m interested in"). */
export function RadioCard({
  title,
  subtitle,
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & { title: string; subtitle: string }) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        "flex flex-col gap-1 rounded-[16px] border-[1.5px] border-line bg-paper px-4 py-3.5 text-left text-ink transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-rose/40 data-[state=checked]:border-ink data-[state=checked]:bg-ink data-[state=checked]:text-paper",
        className,
      )}
      {...props}
    >
      <span className="text-[15px] font-semibold">{title}</span>
      <span className="text-[13px] opacity-75">{subtitle}</span>
    </RadioGroupPrimitive.Item>
  );
}
