import { PathCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/reveal";
import type { homePage } from "@/content/pages/home";

export function HomePaths({ content }: { content: (typeof homePage)["paths"] }) {
  return (
    <section aria-label="Who we serve" className="bg-mist">
      <div className="site-container py-[clamp(56px,7vw,96px)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="m-0 max-w-[620px] font-display text-[clamp(30px,3.4vw,48px)] leading-[1.02] font-semibold tracking-[-.025em]">
              {content.title}
            </h2>
          </Reveal>
          <p className="m-0 max-w-[400px] leading-[1.55] text-gray-800">{content.intro}</p>
        </div>
        <div className="grid-fit-250 gap-3.5">
          {content.items.map((item) => (
            <PathCard key={item.n} item={item} reveal className="bg-paper" />
          ))}
        </div>
      </div>
    </section>
  );
}
