import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/sections/cta-band";
import { WhySection } from "@/components/sections/why-section";
import { PathCard } from "@/components/site/cards";
import { Breadcrumb, Dot, Eyebrow, MediaFrame } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Button } from "@/components/ui/button";
import { getAboutPage, getSharedSections } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getAboutPage();
  return { title: meta.title, description: meta.description, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const [page, shared] = await Promise.all([getAboutPage(), getSharedSections()]);

  return (
    <>
      <section
        aria-labelledby="about-h1"
        className="site-container flex flex-col gap-[clamp(36px,5vw,64px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(40px,5vw,64px)]"
      >
        <div className="grid-fit-460 items-end gap-x-[clamp(40px,6vw,96px)] gap-y-7">
          <div className="flex flex-col gap-7">
            <Breadcrumb current={page.breadcrumb} />
            <h1 id="about-h1" className="m-0 text-h1 font-semibold text-balance">
              <RichText value={page.title} />
            </h1>
          </div>
          <p className="m-0 max-w-[540px] text-lead text-pretty text-gray-900">{page.intro}</p>
        </div>
        <div className="grid-fit-300 gap-3.5">
          <MediaFrame
            image={page.heroImages.primary}
            sizes="(min-width: 1024px) 860px, 100vw"
            priority
            className="min-h-[clamp(280px,34vw,480px)] rounded-media min-[700px]:col-span-2"
          >
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-paper px-4 py-[9px] text-[14px] font-semibold">
              <Dot />
              {page.heroImages.primaryBadge}
            </div>
          </MediaFrame>
          <MediaFrame
            image={page.heroImages.secondary}
            sizes="(min-width: 1024px) 420px, 100vw"
            priority
            className="min-h-[clamp(280px,34vw,480px)] rounded-media"
          />
        </div>
      </section>

      <section
        aria-labelledby="mission-title"
        className="site-container py-[clamp(56px,8vw,120px)]"
      >
        <div className="grid-fit-420 gap-[clamp(36px,6vw,96px)]">
          <div className="flex flex-col gap-6">
            <Eyebrow>{page.mission.eyebrow}</Eyebrow>
            <h2 id="mission-title" className="m-0 text-statement font-medium text-pretty">
              <RichText value={page.mission.title} accentClassName="" />
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6">
            {page.mission.paragraphs.map((p) => (
              <p key={p} className="m-0 text-[18px] leading-[1.65] text-pretty text-gray-900">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-mist">
        <div className="site-container flex flex-col gap-10 py-[clamp(64px,8vw,120px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{page.approach.eyebrow}</Eyebrow>
              <h2 id="approach-title" className="m-0 text-h2-lg font-semibold">
                {page.approach.title}
              </h2>
            </div>
            <Button asChild variant="underline" size="bare">
              <Link href={page.approach.link.href}>{page.approach.link.label}</Link>
            </Button>
          </div>
          <div className="grid-fit-280 gap-3.5">
            {page.approach.items.map((a) => (
              <div
                key={a.n}
                className="flex min-h-[300px] flex-col justify-between gap-14 rounded-panel bg-paper p-[clamp(26px,3vw,36px)] transition-transform duration-350 ease-out-soft hover:-translate-y-1"
              >
                <span className="font-display text-[clamp(56px,5vw,80px)] leading-[.8] font-semibold tracking-[-.04em] text-blush">
                  {a.n}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="m-0 font-display text-[28px] font-semibold tracking-[-.02em]">
                    {a.title}
                  </h3>
                  <p className="m-0 text-[16px] leading-[1.55] text-gray-800">{a.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhySection content={shared.whyChoose} />

      <section
        aria-labelledby="serve-title"
        className="site-container flex flex-col gap-10 section-y-md"
      >
        <div className="flex max-w-[760px] flex-col gap-[18px]">
          <Eyebrow>{page.serve.eyebrow}</Eyebrow>
          <h2 id="serve-title" className="m-0 text-h2-lg font-semibold">
            {page.serve.title}
          </h2>
        </div>
        <div className="grid-fit-250 gap-3.5">
          {page.serve.items.map((item) => (
            <PathCard key={item.n} item={item} className="bg-mist" />
          ))}
        </div>
      </section>

      <CtaBand
        tone="rose"
        title={shared.talentCta.title}
        className="pb-[clamp(72px,9vw,128px)]"
        actions={
          <>
            <Button asChild size="lg" variant="inverse">
              <Link href={page.cta.primary.href}>{page.cta.primary.label}</Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link href={page.cta.secondary.href}>{page.cta.secondary.label}</Link>
            </Button>
          </>
        }
      />
    </>
  );
}
