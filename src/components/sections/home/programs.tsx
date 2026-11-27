"use client";

import Link from "next/link";
import { useState } from "react";

import { type ChipOption, FilterChips } from "@/components/site/filter-chips";
import { Eyebrow } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import type { homePage } from "@/content/pages/home";
import type { Program, ProgramCategory, ProgramCategorySlug } from "@/content/types";

type Filter = "all" | ProgramCategorySlug;

export function HomePrograms({
  content,
  categories,
  programs,
}: {
  content: (typeof homePage)["programs"];
  categories: ProgramCategory[];
  programs: Program[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const label = (slug: ProgramCategorySlug) => categories.find((c) => c.slug === slug)?.label ?? "";

  const options: ChipOption<Filter>[] = [
    { key: "all", label: content.allLabel, count: programs.length },
    ...categories.map((c) => ({
      key: c.slug,
      label: c.label,
      count: programs.filter((p) => p.category === c.slug).length,
    })),
  ];
  const visible = programs.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="programs" aria-labelledby="programs-title" className="bg-mist">
      <div className="site-container section-y-md">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-7">
          <div className="flex max-w-[720px] flex-col gap-[18px]">
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <Reveal>
              <h2 id="programs-title" className="m-0 text-h2-xl font-semibold">
                {content.title}
              </h2>
            </Reveal>
          </div>
          <FilterChips
            label={content.filterLabel}
            options={options}
            value={filter}
            onChange={setFilter}
            size="chip-sm"
          />
        </div>
        <div className="grid-fill-300 gap-3.5" aria-live="polite">
          {visible.map((p) => (
            <article
              key={p.id}
              className="flex min-h-[300px] flex-col gap-[22px] rounded-card border border-line bg-paper p-7 transition-[transform,box-shadow,border-color] duration-350 ease-out-soft hover:-translate-y-1 hover:border-ink hover:shadow-card-hover"
            >
              <div className="flex items-center justify-between gap-3">
                <Badge>{label(p.category)}</Badge>
                <span className="font-display text-[14px] text-gray-500">
                  {String(p.id).padStart(2, "0")}
                </span>
              </div>
              <h3 className="m-0 font-display text-[clamp(22px,1.8vw,26px)] leading-[1.12] font-semibold tracking-[-.015em] text-balance">
                {p.title}
              </h3>
              <p className="m-0 flex-1 text-[15px] leading-[1.55] text-gray-800">{p.summary}</p>
              <div className="flex items-center justify-between gap-3 border-t border-mist pt-[18px]">
                <span className="text-[14px] text-gray-600">{p.format}</span>
                <Link
                  href={`/programs#p-${p.id}`}
                  className="text-[14px] font-semibold text-rose hover:text-ink"
                  aria-label={`${content.learnMore.replace(" →", "")} about ${p.title}`}
                >
                  {content.learnMore}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
