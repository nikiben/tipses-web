import type { Metadata } from "next";

import { HomeAbout } from "@/components/sections/home/about";
import { HomeContact } from "@/components/sections/home/contact";
import { HomeHero } from "@/components/sections/home/hero";
import { HomeImpact } from "@/components/sections/home/impact";
import { HomePaths } from "@/components/sections/home/paths";
import { HomePrograms } from "@/components/sections/home/programs";
import { HomeWorkshops } from "@/components/sections/home/workshops";
import { WhySection } from "@/components/sections/why-section";
import {
  getFormContent,
  getHomePage,
  getProgramCatalog,
  getReachStats,
  getSharedSections,
  getTestimonials,
  getWorkshopListings,
} from "@/lib/content";
import { siteName } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getHomePage();
  return {
    // The root layout's title template doesn't apply to its own page segment.
    title: { absolute: `${meta.title} · ${siteName}` },
    description: meta.description,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const [home, shared, catalog, listings, forms, stats, testimonials] = await Promise.all([
    getHomePage(),
    getSharedSections(),
    getProgramCatalog(),
    getWorkshopListings(),
    getFormContent(),
    getReachStats(),
    getTestimonials(),
  ]);

  return (
    <>
      <HomeHero content={home.hero} />
      <HomePaths content={home.paths} />
      <HomeAbout content={home.about} />
      <HomePrograms
        content={home.programs}
        categories={catalog.categories}
        programs={catalog.programs}
      />
      <WhySection content={shared.whyChoose} reveal />
      <HomeWorkshops
        content={home.workshops}
        workshops={listings.filter((w) => w.featuredOnHome)}
      />
      <HomeImpact
        eyebrow={home.impact.eyebrow}
        quote={shared.aiQuote}
        stats={stats}
        testimonials={testimonials.slice(0, 2)}
      />
      <HomeContact
        content={home.contact}
        cta={shared.talentCta}
        form={forms.copy}
        interests={forms.interests}
      />
    </>
  );
}
