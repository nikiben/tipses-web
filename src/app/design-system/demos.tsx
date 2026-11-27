"use client";

import { useState } from "react";

import { RadioCard } from "@/components/forms/radio-card";
import { FilterChips } from "@/components/site/filter-chips";
import { ToggleCircle } from "@/components/site/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup } from "@/components/ui/radio-group";
import { interestOptions } from "@/content/pages/contact";

export function ChipsDemo() {
  const [v, setV] = useState("all");
  return (
    <div className="flex flex-col gap-4">
      <FilterChips
        label="Demo filter (home size)"
        size="chip-sm"
        value={v}
        onChange={setV}
        options={[
          { key: "all", label: "All", count: 10 },
          { key: "a", label: "Digital & AI", count: 3 },
          { key: "b", label: "Labour relations", count: 4 },
        ]}
      />
      <FilterChips
        label="Demo filter (page size)"
        value={v}
        onChange={setV}
        options={[
          { key: "all", label: "All programs", count: 10 },
          { key: "a", label: "Digital & AI", count: 3 },
          { key: "b", label: "Labour relations", count: 4 },
        ]}
      />
    </div>
  );
}

export function RadioCardsDemo() {
  const [v, setV] = useState(interestOptions[0].value);
  return (
    <RadioGroup value={v} onValueChange={setV} className="grid-fit-200 gap-2" aria-label="Interest">
      {interestOptions.map((o) => (
        <RadioCard key={o.value} value={o.value} title={o.title} subtitle={o.subtitle} />
      ))}
    </RadioGroup>
  );
}

export function AccordionDemo() {
  const [open, setOpen] = useState("one");
  return (
    <Accordion
      type="single"
      collapsible
      value={open}
      onValueChange={setOpen}
      className="border-t-[1.5px] border-ink"
    >
      {["one", "two"].map((id) => (
        <AccordionItem key={id} value={id} className="border-b border-line not-last:border-b">
          <AccordionTrigger className="items-center gap-[18px] rounded-none border-0 py-6 text-[16px] leading-[normal] text-ink hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
            <span className="font-display text-[clamp(20px,1.9vw,27px)] font-semibold tracking-[-.015em]">
              Accordion row {id}
            </span>
            <ToggleCircle open={open === id} />
          </AccordionTrigger>
          <AccordionContent className="h-auto pb-6 text-[16px] leading-[1.6] text-gray-800">
            Expanded content uses the shadcn Accordion (Radix) restyled with the prototype’s ±
            circle.
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="brand">Open dialog →</Button>
      </DialogTrigger>
      <DialogContent>
        <span className="text-[12px] font-semibold tracking-[.12em] text-rose uppercase">
          Register interest
        </span>
        <DialogTitle>Collective Bargaining</DialogTitle>
        <DialogDescription className="text-[15px] text-gray-800">
          The workshop registration modal uses this restyled shadcn Dialog.
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
