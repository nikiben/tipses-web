"use client";

import Link from "next/link";
import { useState } from "react";

import { RegistrationForm } from "@/components/forms/registration-form";
import { type ChipOption, FilterChips } from "@/components/site/filter-chips";
import { Dot } from "@/components/site/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { formCopy as FormCopy } from "@/content/pages/contact";
import type { workshopFilters, workshopsPage } from "@/content/pages/workshops";
import type { WorkshopKind, WorkshopListing } from "@/content/types";
import { formatFee, formatLocation, formatSessionTile } from "@/lib/format";
import { cn } from "@/lib/utils";

type Filter = "all" | WorkshopKind;

/** Filterable workshop cards + "Register interest" dialog. */
export function WorkshopBrowser({
  children,
  copy,
  filters,
  workshops,
  form,
}: {
  /** Server-rendered hero content (breadcrumb, title, intro). */
  children: React.ReactNode;
  copy: typeof workshopsPage;
  filters: typeof workshopFilters;
  workshops: WorkshopListing[];
  form: typeof FormCopy;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [registering, setRegistering] = useState<WorkshopListing | null>(null);

  const options: ChipOption<Filter>[] = filters.map((f) => ({
    key: f.key,
    label: f.label,
    count: f.key === "all" ? workshops.length : workshops.filter((w) => w.kind === f.key).length,
  }));
  const visible = workshops.filter((w) => filter === "all" || w.kind === filter);

  return (
    <>
      <section
        aria-labelledby="ws-h1"
        className="site-container flex flex-col gap-[clamp(28px,4vw,48px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(32px,4vw,48px)]"
      >
        {children}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-ink pt-6">
          <FilterChips
            label={copy.filterLabel}
            options={options}
            value={filter}
            onChange={setFilter}
          />
          <span className="flex items-center gap-2 text-[14px] text-gray-600">
            <Dot />
            {copy.notice}
          </span>
        </div>
      </section>

      <section aria-label="Workshop list" className="site-container pb-[clamp(64px,8vw,112px)]">
        <div className="grid-fill-520 gap-3.5">
          {visible.map((w) => {
            const seminar = w.kind === "seminar";
            const tile = formatSessionTile(w.session);
            const location = formatLocation(w.session?.location ?? null);
            const fee = formatFee(w.session?.fee ?? null);
            return (
              <article
                key={w.programId}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-[clamp(16px,2.4vw,28px)] rounded-panel border border-line p-[clamp(20px,2.4vw,28px)] transition-[border-color,box-shadow,transform] duration-350 ease-out-soft hover:-translate-y-[3px] hover:border-ink hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,.35)]"
              >
                <div
                  className={cn(
                    "flex aspect-[1/1.1] w-[clamp(84px,9vw,108px)] flex-col items-center justify-center gap-1 rounded-tile text-paper",
                    seminar ? "bg-ink" : "bg-rose",
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-semibold tracking-[.14em] uppercase",
                      seminar ? "text-blush" : "text-paper",
                    )}
                  >
                    {tile?.label ?? copy.dateLabel}
                  </span>
                  <span className="font-display text-[clamp(24px,2.4vw,30px)] font-semibold tracking-[-.02em]">
                    {tile?.value ?? copy.tbaLabel}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col gap-3.5">
                  <div className="flex flex-wrap gap-2">
                    <Badge className="tracking-[.06em]">{w.format}</Badge>
                    <Badge variant="outline">{location ?? copy.locationTba}</Badge>
                  </div>
                  <h2 className="m-0 font-display text-[clamp(22px,2vw,28px)] leading-[1.12] font-semibold tracking-[-.015em] text-balance">
                    {w.title}
                  </h2>
                  <p className="m-0 text-[15px] leading-[1.6] text-gray-800">{w.summary}</p>
                  {w.audience && (
                    <p className="m-0 text-[14px] leading-normal text-gray-600">
                      <strong className="font-semibold text-ink">{copy.audienceLabel}</strong>{" "}
                      {w.audience}
                    </p>
                  )}
                  {fee && (
                    <p className="m-0 text-[14px] leading-normal text-gray-600">
                      <strong className="font-semibold text-ink">{copy.feeLabel}</strong> {fee}
                    </p>
                  )}
                  <div className="mt-1 flex flex-wrap gap-2.5">
                    <Button variant="brand" onClick={() => setRegistering(w)}>
                      {copy.registerCta}
                    </Button>
                    <Link
                      href={`/programs#p-${w.programId}`}
                      className="px-1.5 py-[13px] text-[15px] leading-[normal] font-semibold hover:text-rose"
                    >
                      {copy.detailsCta}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Dialog open={registering !== null} onOpenChange={(o) => !o && setRegistering(null)}>
        <DialogContent aria-describedby={undefined}>
          <div className="flex flex-col gap-2 pr-14">
            <span className="text-[12px] font-semibold tracking-[.12em] text-rose uppercase">
              {copy.modal.eyebrow}
            </span>
            <DialogTitle>{registering?.title}</DialogTitle>
          </div>
          {registering && (
            <RegistrationForm
              key={registering.programId}
              workshop={registering.title}
              copy={form}
              submitLabel={copy.modal.submit}
              successMessage={copy.modal.success}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
