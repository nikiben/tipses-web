import type { Metadata } from "next";
import Link from "next/link";

import { WorkshopBrowser } from "@/components/sections/workshops/workshop-browser";
import { Breadcrumb, MediaFrame } from "@/components/site/primitives";
import { RichText } from "@/components/site/rich-text";
import { Button } from "@/components/ui/button";
import { images } from "@/content/media";
import { getFormContent, getWorkshopListings, getWorkshopsPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = (await getWorkshopsPage()).page;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/workshops" },
  };
}

export default async function WorkshopsPage() {
  const [{ page, filters }, listings, forms] = await Promise.all([
    getWorkshopsPage(),
    getWorkshopListings(),
    getFormContent(),
  ]);
  const org = page.organizations;

  return (
    <>
      <WorkshopBrowser copy={page} filters={filters} workshops={listings} form={forms.copy}>
        <Breadcrumb current={page.breadcrumb} />
        <div className="grid-fit-460 items-end gap-x-[clamp(40px,6vw,96px)] gap-y-7">
          <h1 id="ws-h1" className="m-0 text-h1 font-semibold text-balance">
            <RichText value={page.title} />
          </h1>
          <p className="m-0 max-w-[520px] text-lead text-pretty text-gray-900">{page.intro}</p>
        </div>
      </WorkshopBrowser>

      <section
        aria-label="Training for your organization"
        className="site-container pb-[clamp(72px,9vw,128px)]"
      >
        <div className="grid-fit-420 gap-3.5">
          <MediaFrame
            image={{
              ...images.officeTraining,
              alt: "Facilitator presenting to professionals in a training session",
            }}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="min-h-[340px] rounded-media"
          />
          <div className="flex flex-col justify-between gap-8 rounded-media bg-ink p-[clamp(32px,4vw,56px)] text-paper">
            <div className="flex flex-col gap-5">
              <div className="eyebrow text-blush">{org.eyebrow}</div>
              <h2 className="m-0 font-display text-[clamp(32px,3.6vw,52px)] leading-none font-semibold tracking-[-.03em]">
                <RichText value={org.title} accentClassName="text-blush" />
              </h2>
              <p className="m-0 text-[17px] leading-[1.6] text-line">{org.body}</p>
            </div>
            <Button asChild size="lg" variant="brand-inverse" className="self-start">
              <Link href={org.button.href}>{org.button.label}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
