import { cn } from "cn";
import * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-16 w-full min-w-0 resize-y rounded-field border-[1.5px] border-line bg-paper p-[14px] text-[16px] leading-[normal] text-ink transition-colors outline-none focus-visible:border-ink disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-rose",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
