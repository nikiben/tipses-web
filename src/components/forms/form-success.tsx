import { cn } from "@/lib/utils";

/** "Thank you" state shared by the inquiry forms. */
export function FormSuccess({
  title,
  body,
  resetLabel,
  onReset,
  size = "md",
}: {
  title: string;
  body: string;
  resetLabel: string;
  onReset: () => void;
  size?: "md" | "lg";
}) {
  const Heading = size === "lg" ? "h2" : "h3";
  return (
    <output
      className={cn(
        "flex flex-col justify-center gap-4",
        size === "lg" ? "min-h-[460px]" : "min-h-[420px]",
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-ink text-[24px] text-paper">
        ✓
      </span>
      <Heading
        className={cn(
          "m-0 font-display font-semibold tracking-[-.02em]",
          size === "lg" ? "text-[34px]" : "text-[32px]",
        )}
      >
        {title}
      </Heading>
      <p className={cn("m-0 leading-[1.55] text-gray-800", size === "lg" && "text-[17px]")}>
        {body}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="self-start border-0 bg-transparent p-0 text-[15px] font-semibold text-rose"
      >
        {resetLabel}
      </button>
    </output>
  );
}
