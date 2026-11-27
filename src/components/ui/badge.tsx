import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";
import * as React from "react";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-transparent leading-[normal] whitespace-nowrap focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        /** Grey uppercase tag (program category, testimonial tag). */
        default:
          "border-0 bg-mist px-2.5 py-1.5 text-[12px] font-semibold tracking-[.08em] text-ink uppercase",
        /** Outlined uppercase tag ("Location TBA"). */
        outline:
          "border-line px-2.5 py-[5px] text-[12px] font-semibold tracking-[.06em] text-gray-600 uppercase",
        /** Grey sentence-case pill (format label in lists). */
        pill: "border-0 bg-mist px-3 py-[7px] text-[14px] font-medium text-ink",
        /** Outlined white pill on rose surfaces. */
        "outline-light":
          "border-[1.5px] border-paper px-4 py-[9px] text-[14px] font-semibold text-paper",
        /** Blush badge with icon (hero). */
        blush:
          "border-blush bg-blush-50 py-2 pr-3.5 pl-2.5 text-left text-[14px] font-semibold whitespace-normal text-wine",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
