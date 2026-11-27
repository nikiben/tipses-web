import { Fragment } from "react";

import type { RichText as RichTextValue } from "@/content/types";
import { cn } from "@/lib/utils";

/** Italic Instrument Serif emphasis used inside display headings. */
export function Accent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span className={cn("font-serif font-normal tracking-[-.01em] italic", className)} {...props} />
  );
}

/**
 * Renders a CMS-friendly string where `*text*` becomes an <Accent>.
 * Example: "Filling the skills gap; unlocking *tomorrow’s* potential".
 */
export function RichText({
  value,
  accentClassName = "text-rose",
}: {
  value: RichTextValue;
  accentClassName?: string;
}) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <Accent key={i} className={accentClassName}>
            {part.slice(1, -1)}
          </Accent>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
