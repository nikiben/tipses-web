import { MediaFrame } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { RichText } from "@/components/site/rich-text";
import type { whyChoose as WhyContent } from "@/content/pages/shared";

/** Black "Why choose TIPSES" section with sticky intro + numbered pillars. */
export function WhySection({
  content,
  reveal = false,
}: {
  content: typeof WhyContent;
  reveal?: boolean;
}) {
  const heading = (
    <h2 id="why-title" className="m-0 text-h2-xl font-semibold">
      <RichText value={content.title} accentClassName="text-blush" />
    </h2>
  );
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-[70px] bg-ink text-paper">
      <div className="site-container section-y">
        <div className="grid-fit-440 items-start gap-[clamp(40px,6vw,96px)]">
          <div className="flex flex-col gap-7 min-[960px]:sticky min-[960px]:top-[110px]">
            <div className="eyebrow text-blush">{content.eyebrow}</div>
            {reveal ? <Reveal>{heading}</Reveal> : heading}
            <MediaFrame
              image={content.image}
              sizes="(min-width: 960px) 600px, 100vw"
              className="aspect-[4/3] rounded-panel bg-gray-900"
            />
          </div>
          <ol className="m-0 flex list-none flex-col p-0">
            {content.pillars.map((p) => {
              const item = (
                <li
                  key={p.n}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-[clamp(14px,3vw,28px)] border-t border-gray-800 py-[clamp(24px,4vw,36px)]"
                >
                  <span className="pt-2 font-display text-[15px] font-semibold text-blush">
                    {p.n}
                  </span>
                  <div className="flex flex-col gap-3.5">
                    <h3 className="m-0 font-display text-[clamp(26px,2.4vw,34px)] leading-[1.05] font-semibold tracking-[-.02em]">
                      {p.title}
                    </h3>
                    <p className="m-0 max-w-[560px] text-[17px] leading-[1.6] text-line">
                      {p.body}
                    </p>
                  </div>
                </li>
              );
              return reveal ? <Reveal key={p.n}>{item}</Reveal> : item;
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
