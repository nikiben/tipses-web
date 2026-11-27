import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { PathCard as PathCardData, Stat, Testimonial } from "@/content/types";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

import { ArrowCircle } from "./primitives";
import { Reveal } from "./reveal";

/** "Find your path" card: number + ↗, title, body. */
export function PathCard({
  item,
  className,
  reveal,
}: {
  item: PathCardData;
  className?: string;
  reveal?: boolean;
}) {
  const card = (
    <Link
      href={item.href}
      className={cn(
        "flex min-h-[240px] flex-col justify-between gap-10 rounded-card border border-transparent p-7 text-ink transition-[transform,border-color] duration-350 ease-out-soft hover:-translate-y-1 hover:border-ink",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold tracking-[.08em] text-rose">{item.n}</span>
        <ArrowCircle />
      </div>
      <div className="flex flex-col gap-2.5">
        <h3 className="font-display text-[24px] leading-[1.1] font-semibold tracking-[-.015em]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-normal text-gray-800">{item.body}</p>
      </div>
    </Link>
  );
  return reveal ? <Reveal>{card}</Reveal> : card;
}

/** Big-number stat card. */
export function StatCard({ stat, size = "md" }: { stat: Stat; size?: "md" | "lg" }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-card border border-line bg-paper p-7 transition-[border-color,transform] duration-350 ease-out-soft hover:-translate-y-[3px] hover:border-ink">
      <span
        className={cn(
          "font-display font-semibold text-ink",
          size === "md"
            ? "text-[clamp(40px,4vw,56px)] leading-none tracking-[-.03em]"
            : "text-[clamp(48px,5vw,72px)] leading-none tracking-[-.04em]",
        )}
      >
        {formatNumber(stat.value)}
        <span className="text-rose">{stat.suffix}</span>
      </span>
      <span className={cn("font-medium", size === "md" ? "text-[15px]" : "text-[16px]")}>
        {stat.label}
      </span>
    </div>
  );
}

/** Testimonial figure with initials avatar. `compact` = home layout (no tag). */
export function TestimonialCard({
  item,
  variant = "full",
}: {
  item: Testimonial;
  variant?: "full" | "compact";
}) {
  const avatar = (
    <figcaption className="flex items-center gap-3.5">
      <span className="flex size-12 flex-none items-center justify-center rounded-full bg-rose font-display text-[16px] font-semibold text-paper">
        {item.initials}
      </span>
      <span className="flex flex-col gap-0.5">
        <strong className="text-[15px] font-semibold">{item.name}</strong>
        <span className="text-[13px] text-gray-500">{item.role}</span>
      </span>
    </figcaption>
  );

  if (variant === "compact") {
    return (
      <figure className="m-0 flex min-h-[280px] flex-col justify-between gap-7 rounded-panel bg-paper p-[clamp(28px,3vw,40px)]">
        <span aria-hidden="true" className="h-[30px] font-serif text-[72px] leading-[.5] text-rose">
          “
        </span>
        <blockquote className="m-0 text-[20px] leading-normal text-ink">{item.quote}</blockquote>
        {avatar}
      </figure>
    );
  }

  return (
    <figure className="m-0 flex min-h-[320px] flex-col justify-between gap-6 rounded-panel bg-paper p-[clamp(26px,3vw,36px)]">
      <div className="flex items-center justify-between">
        <Badge>{item.tag}</Badge>
        <span aria-hidden="true" className="h-6 font-serif text-[60px] leading-[.5] text-rose">
          “
        </span>
      </div>
      <blockquote className="m-0 text-[19px] leading-normal text-ink">{item.quote}</blockquote>
      {avatar}
    </figure>
  );
}
