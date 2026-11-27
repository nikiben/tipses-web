"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { type ChipOption, FilterChips } from "@/components/site/filter-chips";
import { ToggleCircle } from "@/components/site/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { programsPage } from "@/content/pages/programs";
import type { Program, ProgramCategory, ProgramCategorySlug } from "@/content/types";

type Filter = "all" | ProgramCategorySlug;

const HEADER_OFFSET = 90;

function scrollToId(id: string) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el)
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
          behavior: "smooth",
        });
    }),
  );
}

/**
 * Category filter + grouped program accordions.
 * Deep links: `/programs#p-{id}` opens that program; `/programs#{category}` filters.
 */
export function ProgramBrowser({
  children,
  copy,
  categories,
  programs,
}: {
  /** Server-rendered hero content (breadcrumb, title, intro). */
  children: React.ReactNode;
  copy: typeof programsPage;
  categories: ProgramCategory[];
  programs: Program[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(String(programs[0]?.id ?? ""));

  const applyHash = useCallback(
    (hash: string) => {
      if (!hash) return;
      if (hash.startsWith("p-")) {
        const id = Number(hash.slice(2));
        if (programs.some((p) => p.id === id)) {
          setFilter("all");
          setOpen(String(id));
          scrollToId(hash);
        }
        return;
      }
      const cat = categories.find((c) => c.slug === hash);
      if (cat) {
        setFilter(cat.slug);
        scrollToId("main");
      }
    },
    [categories, programs],
  );

  useEffect(() => {
    const fromLocation = () => applyHash(window.location.hash.slice(1));
    const timer = window.setTimeout(fromLocation, 0);
    // Client-side <Link> navigation to a hash on this page doesn't fire `hashchange`,
    // so read the target hash straight from the clicked link.
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === "/programs" && url.hash) applyHash(url.hash.slice(1));
    };
    window.addEventListener("hashchange", fromLocation);
    window.addEventListener("popstate", fromLocation);
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", fromLocation);
      window.removeEventListener("popstate", fromLocation);
      document.removeEventListener("click", onClick);
    };
  }, [applyHash]);

  const options: ChipOption<Filter>[] = [
    { key: "all", label: copy.allLabel, count: programs.length },
    ...categories.map((c) => ({
      key: c.slug,
      label: c.label,
      count: programs.filter((p) => p.category === c.slug).length,
    })),
  ];

  const groups = categories
    .map((c, i) => ({
      ...c,
      n: String(i + 1).padStart(2, "0"),
      items: programs.filter((p) => p.category === c.slug),
    }))
    .filter((g) => filter === "all" || g.slug === filter);

  return (
    <>
      <section
        aria-labelledby="programs-h1"
        className="site-container flex flex-col gap-[clamp(28px,4vw,48px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(32px,4vw,48px)]"
      >
        {children}
        <FilterChips
          label={copy.filterLabel}
          options={options}
          value={filter}
          onChange={setFilter}
          className="border-t-[1.5px] border-ink pt-6"
        />
      </section>
      <ProgramGroups groups={groups} open={open} setOpen={setOpen} copy={copy} />
    </>
  );
}

function ProgramGroups({
  groups,
  open,
  setOpen,
  copy,
}: {
  groups: (ProgramCategory & { n: string; items: Program[] })[];
  open: string;
  setOpen: (v: string) => void;
  copy: typeof programsPage;
}) {
  return (
    <section
      aria-label="Program list"
      className="site-container flex flex-col gap-[clamp(48px,6vw,80px)] pb-[clamp(64px,8vw,112px)]"
    >
      <Accordion
        type="single"
        collapsible
        value={open}
        onValueChange={setOpen}
        className="contents"
      >
        {groups.map((g) => (
          <div
            key={g.slug}
            id={g.slug}
            className="grid-fit-320 scroll-mt-[90px] items-start gap-x-[clamp(32px,5vw,80px)] gap-y-6"
          >
            <div className="flex flex-col gap-4 min-[900px]:sticky min-[900px]:top-[100px]">
              <span className="font-display text-[14px] font-semibold text-rose">{g.n}</span>
              <h2 className="m-0 font-display text-[clamp(30px,3.2vw,46px)] leading-none font-semibold tracking-[-.03em]">
                {g.label}
              </h2>
              <p className="m-0 max-w-[380px] text-[16px] leading-[1.6] text-gray-800">
                {g.description}
              </p>
              <span className="text-[14px] text-gray-600">{g.items.length} programs</span>
            </div>
            <div className="border-t-[1.5px] border-ink min-[900px]:col-span-2">
              {g.items.map((p) => {
                const isOpen = open === String(p.id);
                return (
                  <AccordionItem
                    key={p.id}
                    id={`p-${p.id}`}
                    value={String(p.id)}
                    className="scroll-mt-[90px] border-b border-line not-last:border-b"
                  >
                    <AccordionTrigger className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[18px] rounded-none border-0 py-[clamp(20px,2.4vw,28px)] text-left text-[16px] leading-[normal] text-ink hover:no-underline focus-visible:ring-rose/40 **:data-[slot=accordion-trigger-icon]:hidden">
                      <span className="w-7 font-display text-[14px] font-normal text-gray-500">
                        {String(p.id).padStart(2, "0")}
                      </span>
                      <span className="flex flex-col gap-2">
                        <span className="font-display text-[clamp(20px,1.9vw,27px)] leading-[1.15] font-semibold tracking-[-.015em] text-balance">
                          {p.title}
                        </span>
                        <span className="text-[14px] font-normal text-gray-600">{p.format}</span>
                      </span>
                      <ToggleCircle open={isOpen} />
                    </AccordionTrigger>
                    <AccordionContent className="h-auto p-0 text-[16px] leading-[normal] [&_a]:no-underline [&_a]:hover:text-paper [&_p:not(:last-child)]:mb-0">
                      <div className="flex flex-col gap-5 pb-[30px] pl-[46px]">
                        <p className="m-0 max-w-[680px] text-[17px] leading-[1.65] text-pretty text-gray-900">
                          {p.detail}
                        </p>
                        {p.audience && (
                          <div className="flex max-w-[680px] items-baseline gap-2.5 text-[15px] text-gray-800">
                            <strong className="font-semibold whitespace-nowrap text-ink">
                              {copy.audienceLabel}
                            </strong>
                            <span>{p.audience}</span>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2.5">
                          <Button asChild variant="brand">
                            <Link href="/contact">{copy.inquireCta}</Link>
                          </Button>
                          {p.hasDates && (
                            <Button asChild variant="outline">
                              <Link href="/workshops">{copy.datesCta}</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </div>
          </div>
        ))}
      </Accordion>
    </section>
  );
}
