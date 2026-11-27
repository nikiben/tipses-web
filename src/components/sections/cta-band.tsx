import { RichText } from "@/components/site/rich-text";
import type { RichText as RichTextValue } from "@/content/types";
import { cn } from "@/lib/utils";

/** Rounded call-to-action band (rose on About, black on Programs). */
export function CtaBand({
  tone,
  title,
  body,
  actions,
  className,
}: {
  tone: "rose" | "ink";
  title: RichTextValue;
  body?: string;
  actions: React.ReactNode;
  className?: string;
}) {
  const heading = (
    <h2
      className={cn(
        "m-0 font-display font-semibold tracking-[-.035em]",
        tone === "rose"
          ? "max-w-[760px] text-[clamp(36px,5vw,72px)] leading-[.96]"
          : "text-[clamp(34px,4.6vw,64px)] leading-[.98]",
      )}
    >
      <RichText value={title} accentClassName={tone === "ink" ? "text-blush" : ""} />
    </h2>
  );
  return (
    <section aria-label="Get in touch" className={cn("site-container", className)}>
      <div
        className={cn(
          "flex flex-wrap items-end justify-between gap-8 rounded-band p-[clamp(32px,5vw,72px)] text-paper",
          tone === "rose" ? "bg-rose" : "bg-ink",
        )}
      >
        {body ? (
          <div className="flex max-w-[720px] flex-col gap-5">
            {heading}
            <p className="m-0 text-[18px] leading-[1.55] text-line">{body}</p>
          </div>
        ) : (
          heading
        )}
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  );
}
