import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";
import * as React from "react";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full leading-[normal] font-semibold whitespace-nowrap transition-[background-color,color,border-color] duration-200 outline-none select-none focus-visible:ring-3 focus-visible:ring-rose/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** Black pill → rose on hover (primary CTA on light surfaces). */
        default: "bg-ink text-paper hover:bg-rose hover:text-paper",
        /** Rose pill → black on hover. */
        brand: "bg-rose text-paper hover:bg-ink hover:text-paper",
        /** Rose pill → white on hover (on black surfaces). */
        "brand-inverse": "bg-rose text-paper hover:bg-paper hover:text-ink",
        /** Black pill → white on hover (on rose surfaces). */
        inverse: "bg-ink text-paper hover:bg-paper hover:text-ink",
        /** 1.5px black outline → filled black on hover. */
        outline: "border-[1.5px] border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
        /** 1.5px white outline → filled white on hover (on dark/rose surfaces). */
        "outline-light":
          "border-[1.5px] border-paper bg-transparent text-paper hover:bg-paper hover:text-ink",
        ghost: "hover:bg-mist hover:text-ink",
        /** Inline text link with rose underline ("Read our full story →"). */
        underline: "h-auto rounded-none border-0 border-b-2 border-b-rose hover:text-rose",
        link: "rounded-none border-0 p-0 text-rose hover:text-ink",
        /** Filter chip: outlined, filled black when aria-pressed. */
        chip: "border-[1.5px] border-ink bg-transparent text-ink aria-pressed:bg-ink aria-pressed:text-paper",
      },
      size: {
        /** 17px × 26px, 16px label — hero / band CTAs. */
        lg: "px-[26px] py-[17px] text-[16px]",
        /** 13px × 22px, 15px label — card / modal CTAs. */
        default: "px-[22px] py-[13px] text-[15px]",
        /** 12px × 20px, 15px label — header CTA. */
        sm: "px-5 py-3 text-[15px]",
        /** Full-width form submit. */
        block: "w-full px-6 py-[17px] text-[16px]",
        bare: "p-0 text-[16px]",
        /** Home filter chips: 10px × 18px, 14px. */
        "chip-sm": "gap-[.25em] px-[18px] py-[10px] text-[14px]",
        /** Page filter chips: 11px × 18px, 15px. */
        chip: "gap-2 px-[18px] py-[11px] text-[15px]",
        icon: "size-11 text-[20px]",
        "icon-sm": "size-10 text-[16px]",
      },
    },
    compoundVariants: [
      { variant: "underline", className: "px-0 pt-0 pb-1" },
      // Outlined pills: the 1.5px border replaces 1px of vertical padding (prototype values).
      { variant: ["outline", "outline-light"], size: "lg", className: "py-4" },
      { variant: ["outline", "outline-light"], size: "default", className: "py-3" },
      { variant: "link", className: "p-0" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
