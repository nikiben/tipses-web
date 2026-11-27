import type { Metadata } from "next";

import { PathCard, StatCard, TestimonialCard } from "@/components/site/cards";
import {
  ArrowCircle,
  Breadcrumb,
  Dot,
  Eyebrow,
  MediaFrame,
  PlaceholderNote,
  ToggleCircle,
} from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { images } from "@/content/media";
import { reachStats as stats } from "@/content/metrics";
import { homePage } from "@/content/pages/home";
import { testimonials } from "@/content/testimonials";
import type { WorkshopSession } from "@/content/types";
import {
  formatFee,
  formatLocation,
  formatNumber,
  formatSessionDates,
  formatSessionTile,
} from "@/lib/format";

import { AccordionDemo, ChipsDemo, DialogDemo, RadioCardsDemo } from "./demos";

export const metadata: Metadata = {
  title: "Design system",
  description: "Living reference of TIPSES design tokens and components.",
  robots: { index: false, follow: false },
};

const brand = [
  { name: "rose", value: "#CB2957", note: "Primary accent · CTAs, eyebrows" },
  { name: "blush", value: "#EDAFB8", note: "Accent on dark · selection" },
  { name: "blush-50", value: "#FDF1F3", note: "Soft pink panel" },
  { name: "wine", value: "#8A1F3D", note: "Text on blush" },
  { name: "ink", value: "#000000", note: "Text · dark surfaces" },
  { name: "paper", value: "#FFFFFF", note: "Page background" },
  { name: "mist", value: "#EEEEEE", note: "Grey sections · chips" },
  { name: "line", value: "#DDDDDD", note: "Hairlines · input borders" },
];
const grays = [
  ["gray-950", "#141414"],
  ["gray-900", "#222222"],
  ["gray-800", "#333333"],
  ["gray-700", "#444444"],
  ["gray-600", "#555555"],
  ["gray-500", "#777777"],
  ["gray-400", "#999999"],
];
const semantic = [
  "background",
  "foreground",
  "primary",
  "secondary",
  "muted",
  "muted-foreground",
  "accent",
  "brand",
  "destructive",
  "border",
  "input",
  "ring",
];
const typeScale = [
  { cls: "text-hero", sample: "Hero display", spec: "clamp(46px, 6.6vw, 100px) / .95 / −.035em" },
  { cls: "text-h1", sample: "Page title", spec: "clamp(46px, 7vw, 108px) / .94 / −.035em" },
  {
    cls: "text-h2-xl",
    sample: "Section heading XL",
    spec: "clamp(36px, 4.6vw, 68px) / .98 / −.03em",
  },
  {
    cls: "text-h2-lg",
    sample: "Section heading L",
    spec: "clamp(34px, 4.4vw, 64px) / .98 / −.03em",
  },
  { cls: "text-h2", sample: "Section heading", spec: "clamp(32px, 4vw, 56px) / 1 / −.03em" },
  {
    cls: "text-statement",
    sample: "Statement paragraph heading",
    spec: "clamp(30px, 3.6vw, 52px) / 1.06 / −.025em · 500",
  },
];
const radii = [
  ["rounded-field", "14px"],
  ["rounded-tile", "20px"],
  ["rounded-card", "24px"],
  ["rounded-panel", "28px"],
  ["rounded-media", "32px"],
  ["rounded-band", "36px"],
  ["rounded-full", "999px"],
];
const shadows = [
  "shadow-card-hover",
  "shadow-menu",
  "shadow-dropdown",
  "shadow-header",
  "shadow-rose-glow",
];

/** Sample data only — demonstrates how confirmed schedule values render. */
const sampleSessions: WorkshopSession[] = [
  {
    id: "sample-1",
    workshopId: 6,
    startDate: "2027-03-08",
    endDate: "2027-03-12",
    location: { city: "Lagos", country: "Nigeria" },
    fee: { amount: 1500, currency: "USD", unit: "per participant" },
  },
  {
    id: "sample-2",
    workshopId: 9,
    startDate: "2027-03-29",
    endDate: "2027-04-02",
    location: { city: "Accra", country: "Ghana" },
    fee: { amount: 1200, currency: "CAD" },
  },
  { id: "sample-3", workshopId: 3, startDate: null, location: null, fee: null },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className="flex flex-col gap-6 border-t border-ink pt-8"
    >
      <h2 id={`${id}-t`} className="m-0 font-display text-[32px] font-semibold tracking-[-.02em]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[12px] text-gray-600">{children}</code>;
}

export default function DesignSystemPage() {
  return (
    <div className="site-container flex flex-col gap-16 pt-[clamp(40px,6vw,88px)] pb-24">
      <header className="flex flex-col gap-6">
        <Breadcrumb current="Design system" />
        <h1 className="m-0 text-h1 font-semibold text-balance">
          <RichText value="TIPSES *design system*" />
        </h1>
        <p className="m-0 max-w-[640px] text-lead text-gray-900">
          Living reference for the tokens in <Code>src/app/globals.css</Code> and the restyled
          shadcn/ui components. Not indexed and excluded from the sitemap.
        </p>
      </header>

      <Block id="colors" title="Colour">
        <div className="grid-fill-200 gap-3.5">
          {brand.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-card border border-line">
              <div className="h-24" style={{ background: c.value }} />
              <div className="flex flex-col gap-1 p-4">
                <strong className="font-semibold">{c.name}</strong>
                <Code>
                  {c.value} · bg-{c.name}
                </Code>
                <span className="text-[13px] text-gray-600">{c.note}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {grays.map(([n, v]) => (
            <div
              key={n}
              className="flex items-center gap-2 rounded-full border border-line py-1.5 pr-3 pl-1.5"
            >
              <span className="size-6 rounded-full" style={{ background: v }} />
              <Code>
                {n} {v}
              </Code>
            </div>
          ))}
        </div>
        <h3 className="m-0 font-display text-[20px] font-semibold">shadcn semantic variables</h3>
        <div className="grid-fill-160 gap-2">
          {semantic.map((n) => (
            <div key={n} className="flex items-center gap-2.5">
              <span
                className="size-8 flex-none rounded-[10px] border border-line"
                style={{ background: `var(--${n})` }}
              />
              <Code>--{n}</Code>
            </div>
          ))}
        </div>
      </Block>

      <Block id="type" title="Typography">
        <div className="grid-fit-260 gap-3.5">
          <div className="rounded-card bg-mist p-6">
            <div className="font-display text-[40px] font-semibold tracking-[-.03em]">
              Bricolage Grotesque
            </div>
            <Code>font-display · 400–700 · opsz</Code>
          </div>
          <div className="rounded-card bg-mist p-6">
            <div className="font-sans text-[40px] font-medium">Instrument Sans</div>
            <Code>font-sans · 400 / 500 / 600 · body</Code>
          </div>
          <div className="rounded-card bg-mist p-6">
            <div className="font-serif text-[40px] italic">Instrument Serif</div>
            <Code>font-serif italic · accent words</Code>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {typeScale.map((t) => (
            <div key={t.cls} className="flex flex-col gap-2 border-b border-line pb-6">
              <div className={`${t.cls} font-semibold`}>
                <RichText value={`${t.sample} *accent*`} />
              </div>
              <Code>
                .{t.cls} — {t.spec}
              </Code>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <p className="m-0 max-w-[540px] text-lead text-gray-900">
              Lead paragraph — clamp(17px, 1.4vw, 20px) / 1.6. We empower individuals and
              organizations through transformative training.
            </p>
            <Code>.text-lead</Code>
          </div>
          <div className="flex flex-col gap-2">
            <Eyebrow>Eyebrow label</Eyebrow>
            <Code>.eyebrow — 13px / 600 / .12em / uppercase</Code>
          </div>
        </div>
      </Block>

      <Block id="shape" title="Radius, shadow & layout">
        <div className="flex flex-wrap gap-3.5">
          {radii.map(([cls, v]) => (
            <div key={cls} className="flex flex-col items-center gap-2">
              <div className={`size-24 border-[1.5px] border-ink bg-blush-50 ${cls}`} />
              <Code>
                {cls} {v}
              </Code>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-6 bg-mist p-8">
          {shadows.map((s) => (
            <div key={s} className={`flex h-24 w-44 items-end rounded-card bg-paper p-3 ${s}`}>
              <Code>{s}</Code>
            </div>
          ))}
        </div>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          <li>
            <Code>.site-container</Code> — max-width 1360px, gutter clamp(20px, 4vw, 48px)
          </li>
          <li>
            <Code>.grid-fit-[n] / .grid-fill-[n]</Code> — repeat(auto-fit|auto-fill,
            minmax(min(100%, n px), 1fr))
          </li>
          <li>
            <Code>.section-y / .section-y-md / .section-y-sm</Code> — clamp(72,9vw,140) ·
            clamp(72,9vw,128) · clamp(64,8vw,112)
          </li>
        </ul>
      </Block>

      <Block id="buttons" title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">Explore programs →</Button>
          <Button size="lg" variant="outline">
            Partner with us
          </Button>
          <Button size="lg" variant="brand">
            Partner with us →
          </Button>
          <Button variant="brand">Register interest →</Button>
          <Button size="sm" variant="brand">
            Inquire about training →
          </Button>
          <Button variant="underline" size="bare">
            Read our full story →
          </Button>
          <Button variant="link" size="bare" className="text-[14px]">
            Learn more →
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-band bg-ink p-8">
          <Button size="lg" variant="brand-inverse">
            Talk to us →
          </Button>
          <Button size="lg" variant="outline-light">
            Explore programs
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-band bg-rose p-8">
          <Button size="lg" variant="inverse">
            Inquire about training →
          </Button>
          <Button size="lg" variant="outline-light">
            Explore programs
          </Button>
        </div>
        <Code>
          variants: default · brand · brand-inverse · inverse · outline · outline-light · ghost ·
          underline · link · chip — sizes: lg · default · sm · block · bare · chip · chip-sm · icon
          · icon-sm
        </Code>
      </Block>

      <Block id="chips" title="Filter chips & badges">
        <ChipsDemo />
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Digital &amp; AI</Badge>
          <Badge variant="outline">Location TBA</Badge>
          <Badge variant="pill">One-week seminar</Badge>
          <Badge variant="blush">
            <span className="flex size-[22px] items-center justify-center rounded-full bg-rose text-[12px] text-paper">
              ↗
            </span>
            Training for individuals, organizations &amp; communities
          </Badge>
          <span className="rounded-full bg-rose p-2">
            <Badge variant="outline-light">Become a partner</Badge>
          </span>
        </div>
      </Block>

      <Block id="forms" title="Form controls">
        <div className="grid-fit-260 gap-4 rounded-media bg-mist p-8">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-name">Full name</Label>
            <Input id="ds-name" placeholder="Jane Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-email">Email (invalid)</Label>
            <Input id="ds-email" aria-invalid placeholder="jane@organization.org" />
            <span className="text-[13px] font-medium text-rose">
              Please enter a valid email address.
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-select">I’m interested in</Label>
            <NativeSelect id="ds-select">
              <NativeSelectOption>Training for my organization</NativeSelectOption>
              <NativeSelectOption>Partnering with TIPSES</NativeSelectOption>
            </NativeSelect>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-msg">Message</Label>
            <Textarea id="ds-msg" rows={3} placeholder="Tell us about your goals" />
          </div>
        </div>
        <RadioCardsDemo />
        <Code>
          Forms use shadcn Field + react-hook-form Controller + zod (see components/forms/*).
          Submit: Button size=&quot;block&quot;.
        </Code>
      </Block>

      <Block id="disclosure" title="Accordion & dialog">
        <AccordionDemo />
        <div>
          <DialogDemo />
        </div>
      </Block>

      <Block id="schedule" title="Schedule & metric formatting">
        <p className="m-0 max-w-[720px] text-gray-800">
          Content stores raw values (ISO dates, numeric fees, numbers);{" "}
          <Code>src/lib/format.ts</Code> renders them. Sample data below is illustrative only.
        </p>
        <div className="flex flex-wrap gap-3.5">
          {sampleSessions.map((s) => {
            const tile = formatSessionTile(s);
            return (
              <div
                key={s.id}
                className="flex items-center gap-4 rounded-panel border border-line p-4"
              >
                <div className="flex aspect-[1/1.1] w-[96px] flex-col items-center justify-center gap-1 rounded-tile bg-ink text-paper">
                  <span className="text-[11px] font-semibold tracking-[.14em] text-blush uppercase">
                    {tile?.label ?? "Date"}
                  </span>
                  <span className="font-display text-[26px] font-semibold tracking-[-.02em]">
                    {tile?.value ?? "TBA"}
                  </span>
                </div>
                <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[14px]">
                  <dt className="font-semibold">Dates</dt>
                  <dd className="m-0">{formatSessionDates(s) ?? "Date TBA"}</dd>
                  <dt className="font-semibold">Location</dt>
                  <dd className="m-0">{formatLocation(s.location) ?? "Location TBA"}</dd>
                  <dt className="font-semibold">Fee</dt>
                  <dd className="m-0">{formatFee(s.fee) ?? "—"}</dd>
                </dl>
              </div>
            );
          })}
        </div>
        <Code>formatNumber(2000) → {formatNumber(2000)}</Code>
      </Block>

      <Block id="cards" title="Cards & primitives">
        <div className="grid-fit-250 gap-3.5 bg-mist p-6">
          {homePage.paths.items.slice(0, 2).map((p) => (
            <PathCard key={p.n} item={p} className="bg-paper" />
          ))}
          <StatCard stat={stats[0]} />
          <StatCard stat={stats[3]} size="lg" />
        </div>
        <div className="grid-fit-380 gap-3.5 bg-mist p-6">
          <TestimonialCard item={testimonials[0]} variant="compact" />
          <TestimonialCard item={testimonials[1]} />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Dot />
          <ArrowCircle />
          <ToggleCircle open={false} />
          <ToggleCircle open />
          <Eyebrow>Eyebrow</Eyebrow>
          <Breadcrumb current="Current page" />
        </div>
        <PlaceholderNote>PLACEHOLDER — content awaiting client confirmation.</PlaceholderNote>
        <MediaFrame
          image={images.learnersCollaborating}
          sizes="(min-width: 1024px) 640px, 100vw"
          zoom="sm"
          className="aspect-[16/10] max-w-[640px] rounded-panel"
        />
      </Block>
    </div>
  );
}
