import { StatCard, TestimonialCard } from "@/components/site/cards";
import { Eyebrow } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { RichText } from "@/components/site/rich-text";
import type { aiQuote as AiQuote } from "@/content/pages/shared";
import type { Stat, Testimonial } from "@/content/types";

export function HomeImpact({
  eyebrow,
  quote,
  stats,
  testimonials,
}: {
  eyebrow: string;
  quote: typeof AiQuote;
  stats: Stat[];
  testimonials: Testimonial[];
}) {
  return (
    <section id="impact" aria-labelledby="impact-title" className="bg-mist">
      <div className="site-container flex flex-col gap-[clamp(48px,6vw,80px)] section-y">
        <div className="flex max-w-[1100px] flex-col gap-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Reveal>
            <blockquote
              id="impact-title"
              className="m-0 font-display text-[clamp(30px,4vw,58px)] leading-[1.06] font-medium tracking-[-.025em] text-pretty"
            >
              “<RichText value={quote.text} />”
            </blockquote>
          </Reveal>
          <div className="text-[15px] text-gray-600">{quote.attribution}</div>
        </div>
        <div className="grid-fit-220 gap-3.5">
          {stats.map((s) => (
            <StatCard key={s.label} stat={s} />
          ))}
        </div>
        <div className="grid-fit-380 gap-3.5">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} item={t} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
}
