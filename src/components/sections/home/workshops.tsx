"use client";

import Link from "next/link";
import { useState } from "react";

import { Eyebrow, PlaceholderNote, ToggleCircle } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { homePage } from "@/content/pages/home";
import type { WorkshopListing } from "@/content/types";
import { formatFee, formatLocation, formatSessionDates } from "@/lib/format";

export function HomeWorkshops({
  content,
  workshops,
}: {
  content: (typeof homePage)["workshops"];
  workshops: WorkshopListing[];
}) {
  const [open, setOpen] = useState(String(workshops[0]?.programId ?? ""));
  // The note stays until every listed session has a date, location and fee.
  const scheduleIncomplete = workshops.some(
    (w) => !w.session?.startDate || !w.session.location || !w.session.fee,
  );

  return (
    <section id="workshops" aria-labelledby="workshops-title" className="site-container section-y">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-7">
        <div className="flex max-w-[760px] flex-col gap-[18px]">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <Reveal>
            <h2 id="workshops-title" className="m-0 text-h2-xl font-semibold">
              {content.title}
            </h2>
          </Reveal>
        </div>
        <Button asChild variant="underline" size="bare">
          <Link href={content.link.href}>{content.link.label}</Link>
        </Button>
      </div>

      {scheduleIncomplete && (
        <PlaceholderNote className="mb-5">{content.placeholderNote}</PlaceholderNote>
      )}

      <Accordion
        type="single"
        collapsible
        value={open}
        onValueChange={setOpen}
        className="border-t-[1.5px] border-ink"
      >
        {workshops.map((w) => {
          const isOpen = open === String(w.programId);
          const fee = formatFee(w.session?.fee ?? null);
          return (
            <AccordionItem
              key={w.programId}
              value={String(w.programId)}
              className="border-b border-line not-last:border-b"
            >
              <AccordionTrigger className="grid-fit-180 grid w-full items-center gap-x-7 gap-y-4 rounded-none border-0 py-7 text-left text-[16px] leading-[normal] text-ink hover:no-underline focus-visible:ring-rose/40 **:data-[slot=accordion-trigger-icon]:hidden">
                <span className="flex flex-col gap-1">
                  <span className="font-display text-[22px] font-semibold tracking-[-.01em]">
                    {formatSessionDates(w.session) ?? content.dateTba}
                  </span>
                  <span className="text-[13px] font-normal text-gray-500">
                    {formatLocation(w.session?.location ?? null) ?? content.locationTba}
                  </span>
                </span>
                <span className="col-span-2 font-display text-[clamp(20px,1.9vw,28px)] leading-[1.15] font-medium tracking-[-.015em]">
                  {w.title}
                </span>
                <span className="flex items-center justify-between gap-4">
                  <Badge variant="pill">{w.format}</Badge>
                  <ToggleCircle open={isOpen} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="h-auto p-0 text-[16px] leading-[normal] [&_a]:no-underline [&_a]:hover:text-paper [&_p:not(:last-child)]:mb-0">
                <div className="grid-fit-320 gap-x-12 gap-y-5 pb-8">
                  <p className="m-0 max-w-[620px] text-[16px] leading-[1.6] text-gray-800">
                    {w.homeSummary ?? w.summary}
                  </p>
                  <div className="flex flex-col items-start gap-4">
                    {w.audience && (
                      <div className="text-[14px] text-gray-600">
                        <strong className="font-semibold text-ink">{content.audienceLabel}</strong>{" "}
                        {w.audience}
                      </div>
                    )}
                    {fee && (
                      <div className="text-[14px] text-gray-600">
                        <strong className="font-semibold text-ink">{content.feeLabel}</strong> {fee}
                      </div>
                    )}
                    <Button asChild variant="brand">
                      <Link href={content.registerCta.href}>{content.registerCta.label}</Link>
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
