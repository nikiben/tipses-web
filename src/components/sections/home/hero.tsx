import Link from "next/link";

import { MediaFrame } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Badge } from "@/components/ui/badge";
import type { homePage } from "@/content/pages/home";
import { cn } from "@/lib/utils";

const stepLabel = (s: { n: string; label: string }) => (
  <span className="flex gap-1.5 text-[13px] font-semibold">
    <span className="text-rose">{s.n}</span>
    {s.label}
  </span>
);

/** Home hero — "growth" layout from the prototype. */
export function HomeHero({ content }: { content: (typeof homePage)["hero"] }) {
  const { panel } = content;
  const [learn, grow, advance] = panel.steps;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="site-container pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,80px)]"
    >
      <div className="grid-fit-460 items-center gap-[clamp(36px,5vw,72px)]">
        <div className="flex flex-col gap-[30px]">
          <Badge variant="blush" className="gap-2.5 self-start">
            <span
              aria-hidden="true"
              className="flex size-[22px] items-center justify-center rounded-full bg-rose text-[12px] text-paper"
            >
              ↗
            </span>
            {content.badge}
          </Badge>
          <h1 id="hero-title" className="m-0 text-hero font-semibold text-balance">
            <RichText value={content.title} />
          </h1>
          <p className="m-0 max-w-[520px] text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-pretty text-gray-900">
            {content.intro}
          </p>
          <div className="grid-fit-220 max-w-[560px] gap-3">
            {content.ctas.map((cta) => {
              const dark = cta.variant === "dark";
              return (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-[22px] px-5 transition-[background-color,transform] duration-250 hover:-translate-y-0.5",
                    dark
                      ? "bg-ink py-[18px] text-paper hover:bg-rose"
                      : "border-[1.5px] border-ink bg-paper py-[17px] text-ink hover:bg-mist",
                  )}
                >
                  <span className="flex flex-col gap-[3px]">
                    <span
                      className={cn("text-[13px] font-semibold", dark ? "text-blush" : "text-rose")}
                    >
                      {cta.kicker}
                    </span>
                    <span className="text-[17px] font-semibold">{cta.label}</span>
                  </span>
                  <span aria-hidden="true" className="text-[20px]">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="relative rounded-band bg-blush-50 p-[clamp(18px,2.4vw,30px)] pt-[clamp(40px,5vw,72px)]">
          <div className="grid h-[340px] grid-cols-3 items-end gap-[clamp(8px,1.2vw,14px)] min-[600px]:h-[clamp(380px,36vw,520px)]">
            <div className="flex h-[52%] flex-col gap-2.5">
              <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-hidden rounded-card bg-ink p-[clamp(14px,1.6vw,22px)] text-paper">
                <span className="text-[11px] font-semibold tracking-[.14em] text-blush uppercase">
                  {panel.whatWeDo.eyebrow}
                </span>
                <div className="font-display text-[clamp(15px,1.5vw,22px)] leading-[1.1] font-medium tracking-[-.01em]">
                  {panel.whatWeDo.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
              {stepLabel(learn)}
            </div>
            {[
              { step: grow, h: "h-[76%]" },
              { step: advance, h: "h-full" },
            ].map(({ step, h }) => (
              <div key={step.n} className={cn("flex flex-col gap-2.5", h)}>
                {step.image && (
                  <MediaFrame
                    image={step.image}
                    sizes="(min-width: 960px) 220px, 33vw"
                    priority
                    zoom="md"
                    className="min-h-0 flex-1 rounded-card"
                  />
                )}
                {stepLabel(step)}
              </div>
            ))}
          </div>
          <div className="absolute top-[clamp(14px,1.8vw,24px)] right-[clamp(18px,2.4vw,30px)] left-[clamp(18px,2.4vw,30px)] flex items-center justify-between gap-3">
            <span className="text-[12px] font-semibold tracking-[.14em] text-wine uppercase">
              {panel.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-full bg-rose text-[18px] text-paper shadow-rose-glow"
            >
              ↗
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
