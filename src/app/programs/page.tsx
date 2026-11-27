import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/sections/cta-band";
import { ProgramBrowser } from "@/components/sections/programs/program-browser";
import { Breadcrumb, Eyebrow } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Button } from "@/components/ui/button";
import { getProgramCatalog, getProgramsPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getProgramsPage();
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/programs" },
  };
}

export default async function ProgramsPage() {
  const [page, { categories, programs }] = await Promise.all([
    getProgramsPage(),
    getProgramCatalog(),
  ]);

  return (
    <>
      <ProgramBrowser copy={page} categories={categories} programs={programs}>
        <Breadcrumb current={page.breadcrumb} />
        <div className="grid-fit-460 items-end gap-x-[clamp(40px,6vw,96px)] gap-y-7">
          <h1 id="programs-h1" className="m-0 text-h1 font-semibold text-balance">
            <RichText value={page.title} />
          </h1>
          <p className="m-0 max-w-[520px] text-lead text-pretty text-gray-900">{page.intro}</p>
        </div>
      </ProgramBrowser>

      <section aria-labelledby="delivery-title" className="bg-mist">
        <div className="site-container flex flex-col gap-10 section-y-sm">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>{page.delivery.eyebrow}</Eyebrow>
            <h2 id="delivery-title" className="m-0 text-h2 font-semibold">
              {page.delivery.title}
            </h2>
          </div>
          <div className="grid-fit-260 gap-3.5">
            {page.delivery.formats.map((f) => (
              <div
                key={f.n}
                className="flex min-h-[220px] flex-col gap-3.5 rounded-panel bg-paper p-[30px]"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-ink font-display font-semibold text-paper">
                  {f.n}
                </span>
                <h3 className="mt-4 mb-0 font-display text-[26px] font-semibold tracking-[-.02em]">
                  {f.title}
                </h3>
                <p className="m-0 leading-[1.55] text-gray-800">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        tone="ink"
        title={page.cta.title}
        body={page.cta.body}
        className="section-y-md"
        actions={
          <Button asChild size="lg" variant="brand-inverse">
            <Link href={page.cta.button.href}>{page.cta.button.label}</Link>
          </Button>
        }
      />
    </>
  );
}
