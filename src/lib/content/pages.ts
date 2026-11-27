import { cacheTag } from "next/cache";

import { aboutPage } from "@/content/pages/about";
import { contactPage, formCopy, interestOptions } from "@/content/pages/contact";
import { homePage } from "@/content/pages/home";
import { impactPage } from "@/content/pages/impact";
import { programsPage } from "@/content/pages/programs";
import { aiQuote, talentCta, whyChoose } from "@/content/pages/shared";
import { workshopFilters, workshopsPage } from "@/content/pages/workshops";
import { testimonials } from "@/content/testimonials";

import { contentTags } from "./tags";

/** Editorial page copy. Data (catalog, schedule, organization, metrics) has its own getters. */

export async function getHomePage() {
  "use cache";
  cacheTag(contentTags.pages);
  return homePage;
}

export async function getAboutPage() {
  "use cache";
  cacheTag(contentTags.pages);
  return aboutPage;
}

export async function getProgramsPage() {
  "use cache";
  cacheTag(contentTags.pages);
  return programsPage;
}

export async function getWorkshopsPage() {
  "use cache";
  cacheTag(contentTags.pages);
  return { page: workshopsPage, filters: workshopFilters };
}

export async function getImpactPage() {
  "use cache";
  cacheTag(contentTags.pages);
  return impactPage;
}

export async function getContactPage() {
  "use cache";
  cacheTag(contentTags.pages);
  return contactPage;
}

/** Form labels, placeholders and the "I’m interested in" options. */
export async function getFormContent() {
  "use cache";
  cacheTag(contentTags.pages);
  return { copy: formCopy, interests: interestOptions };
}

/** Sections reused across pages. */
export async function getSharedSections() {
  "use cache";
  cacheTag(contentTags.pages);
  return { whyChoose, aiQuote, talentCta };
}

export async function getTestimonials() {
  "use cache";
  cacheTag(contentTags.testimonials);
  return testimonials;
}
