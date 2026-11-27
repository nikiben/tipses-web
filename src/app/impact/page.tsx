import type { Metadata } from "next";
import Link from "next/link";

import { StatCard, TestimonialCard } from "@/components/site/cards";
import { Breadcrumb, Eyebrow, MediaFrame } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Button } from "@/components/ui/button";
import { getImpactPage, getReachStats, getSharedSections, getTestimonials } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getImpactPage();
  return { title: meta.title, description: meta.description, alternates: { canonical: "/impact" } };
}

export default async function ImpactPage() {
  const [page, shared, stats, testimonials] = await Promise.all([
    getImpactPage(),
    getSharedSections(),
    getReachStats(),
    getTestimonials(),
  ]);

  return (
    <>
      <section
        aria-labelledby="impact-h1"
        className="site-container flex flex-col gap-[clamp(28px,4vw,48px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,80px)]"
      >
        <Breadcrumb current={page.breadcrumb} />
        <h1 id="impact-h1" className="m-0 max-w-[1200px] text-h1 font-semibold text-balance">
          <RichText value={page.title} />
        </h1>
        <div className="grid-fit-420 gap-3.5">
          <MediaFrame
            image={page.heroImage}
            sizes="(min-width: 1024px) 640px, 100vw"
            priority
            className="min-h-[clamp(300px,32vw,460px)] rounded-media"
          />
          <figure className="m-0 flex flex-col justify-between gap-8 rounded-media bg-mist p-[clamp(28px,4vw,56px)]">
            <span
              aria-hidden="true"
              className="h-12 font-serif text-[110px] leading-[.6] text-rose"
            >
              “
            </span>
            <blockquote className="m-0 font-display text-[clamp(24px,2.6vw,38px)] leading-[1.12] font-medium tracking-[-.02em] text-pretty">
              <RichText value={shared.aiQuote.text} />
            </blockquote>
            <figcaption className="text-[15px] text-gray-600">
              {shared.aiQuote.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="goals-title" className="bg-ink text-paper">
        <div className="site-container flex flex-col gap-12 section-y-md">
          <div className="flex max-w-[780px] flex-col gap-[18px]">
            <div className="eyebrow text-blush">{page.goals.eyebrow}</div>
            <h2 id="goals-title" className="m-0 text-h2-lg font-semibold">
              {page.goals.title}
            </h2>
          </div>
          <div className="grid-fit-240 gap-px overflow-hidden rounded-panel border border-gray-800 bg-gray-800">
            {page.goals.items.map((g) => (
              <div
                key={g.n}
                className="flex min-h-[240px] flex-col justify-between gap-10 bg-ink p-[clamp(24px,2.6vw,34px)] transition-colors duration-300 hover:bg-gray-950"
              >
                <span className="font-display text-[14px] font-semibold text-blush">{g.n}</span>
                <div className="flex flex-col gap-2.5">
                  <h3 className="m-0 font-display text-[24px] leading-[1.1] font-semibold tracking-[-.015em]">
                    {g.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.55] text-line">{g.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="numbers-title"
        className="site-container flex flex-col gap-9 section-y-md"
      >
        <div className="flex flex-col gap-[18px]">
          <Eyebrow>{page.numbers.eyebrow}</Eyebrow>
          <h2 id="numbers-title" className="m-0 text-h2 font-semibold">
            {page.numbers.title}
          </h2>
        </div>
        <div className="grid-fit-220 gap-3.5">
          {stats.map((s) => (
            <StatCard key={s.label} stat={s} size="lg" />
          ))}
        </div>
      </section>

      <section aria-labelledby="stories-title" className="bg-mist">
        <div className="site-container flex flex-col gap-9 section-y-md">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>{page.stories.eyebrow}</Eyebrow>
            <h2 id="stories-title" className="m-0 text-h2 font-semibold">
              {page.stories.title}
            </h2>
          </div>
          <div className="grid-fit-320 gap-3.5">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} item={t} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="where-title" className="site-container section-y-md">
        <div className="grid-fit-420 items-center gap-[clamp(32px,5vw,72px)]">
          <MediaFrame
            image={page.where.image}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="min-h-[clamp(300px,34vw,480px)] rounded-media"
          />
          <div className="flex flex-col gap-6">
            <Eyebrow>{page.where.eyebrow}</Eyebrow>
            <h2 id="where-title" className="m-0 text-h2 font-semibold">
              <RichText value={page.where.title} />
            </h2>
            <p className="m-0 text-[18px] leading-[1.65] text-gray-900">{page.where.body}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" variant="brand">
                <Link href={page.where.primary.href}>{page.where.primary.label}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={page.where.secondary.href}>{page.where.secondary.label}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
