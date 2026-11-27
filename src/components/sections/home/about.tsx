import Link from "next/link";

import { Eyebrow, MediaFrame } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { RichText } from "@/components/site/rich-text";
import { Button } from "@/components/ui/button";
import type { homePage } from "@/content/pages/home";

export function HomeAbout({ content }: { content: (typeof homePage)["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="site-container section-y">
      <div className="grid-fit-420 gap-[clamp(40px,6vw,96px)]">
        <div className="flex flex-col gap-7">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <Reveal>
            <h2 id="about-title" className="m-0 text-statement font-medium text-pretty">
              <RichText value={content.title} accentClassName="" />
            </h2>
          </Reveal>
          <MediaFrame
            image={content.image}
            sizes="(min-width: 1024px) 620px, 100vw"
            className="aspect-[16/10] rounded-panel"
          />
        </div>
        <div className="flex flex-col justify-end gap-7">
          {content.paragraphs.map((p) => (
            <p key={p} className="m-0 text-[18px] leading-[1.65] text-pretty text-gray-900">
              {p}
            </p>
          ))}
          <dl className="m-0 flex flex-col border-t border-ink">
            {content.approach.map((a) => (
              <div
                key={a.key}
                className="grid grid-cols-[140px_1fr] gap-5 border-b border-line py-[22px]"
              >
                <dt className="font-display text-[17px] font-semibold">{a.key}</dt>
                <dd className="m-0 text-[16px] leading-[1.55] text-gray-800">{a.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="underline" size="bare" className="self-start">
            <Link href={content.link.href}>{content.link.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
