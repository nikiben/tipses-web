import { cacheTag } from "next/cache";

import { programCategories, programs } from "@/content/catalog/programs";
import { workshops } from "@/content/catalog/workshops";
import type { Program, ProgramCategory, Workshop } from "@/content/types";

import { contentTags } from "./tags";

/** Program categories and programs. */
export async function getProgramCatalog(): Promise<{
  categories: ProgramCategory[];
  programs: Program[];
}> {
  "use cache";
  cacheTag(contentTags.catalog);
  return { categories: programCategories, programs };
}

/** Workshop catalog (titles, formats, audiences, descriptions — no scheduling). */
export async function getWorkshopCatalog(): Promise<Workshop[]> {
  "use cache";
  cacheTag(contentTags.catalog);
  return workshops;
}
