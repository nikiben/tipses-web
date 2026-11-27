import Image from "next/image";
import Link from "next/link";

import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

/** Uppercase section label (13px / 600 / .12em). Defaults to rose. */
export function Eyebrow({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("eyebrow text-rose", className)} {...props} />;
}

/** Small brand dot used in eyebrows, breadcrumbs and nav. */
export function Dot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-2 shrink-0 rounded-full bg-rose", className)}
      {...props}
    />
  );
}

/** Black circle with ↗ — used on path cards. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-[38px] items-center justify-center rounded-full bg-ink text-[16px] text-paper",
        className,
      )}
    >
      ↗
    </span>
  );
}

/** 44px outlined circle showing + / − for accordions. */
export function ToggleCircle({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-11 flex-none items-center justify-center rounded-full border-[1.5px] border-ink text-[20px] transition-all duration-250",
        open ? "bg-ink text-paper" : "bg-transparent text-ink",
      )}
    >
      {open ? "−" : "+"}
    </span>
  );
}

/** Breadcrumb row on inner-page heroes. */
export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 eyebrow">
      <Link href="/" className="text-gray-600 hover:text-rose">
        Home
      </Link>
      <span aria-hidden="true" className="text-line">
        /
      </span>
      <span aria-current="page" className="flex items-center gap-2">
        <Dot />
        {current}
      </span>
    </nav>
  );
}

/**
 * Rounded image frame with the prototype's #DDDDDD skeleton background.
 * The image fills the frame (object-cover); size the frame with className.
 */
export function MediaFrame({
  image,
  className,
  sizes,
  priority,
  zoom,
  children,
}: {
  image: ImageAsset;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Scale on hover (prototype: 1.04–1.06 over 1.2s). */
  zoom?: "sm" | "md";
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("group/media relative overflow-hidden bg-line", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover",
          zoom && "transition-transform duration-[1200ms] ease-out-soft",
          zoom === "sm" && "group-hover/media:scale-[1.04]",
          zoom === "md" && "group-hover/media:scale-[1.06]",
        )}
      />
      {children}
    </div>
  );
}

/** Dashed monospace note for content awaiting client confirmation. */
export function PlaceholderNote({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-[12px] border border-dashed border-blush bg-blush-50 px-3.5 py-2.5 font-mono text-[12px] text-wine",
        className,
      )}
      {...props}
    />
  );
}
