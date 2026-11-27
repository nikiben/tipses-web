import { cacheTag } from "next/cache";

import { workshopSessions } from "@/content/schedule";
import type { WorkshopListing, WorkshopSession } from "@/content/types";

import { getWorkshopCatalog } from "./catalog";
import { contentTags } from "./tags";

/** All scheduled sessions (dates, locations, fees). */
export async function getWorkshopSessions(): Promise<WorkshopSession[]> {
  "use cache";
  cacheTag(contentTags.schedule);
  return workshopSessions;
}

/** Earliest dated session first; undated (TBA) sessions last. */
function bySessionDate(a: WorkshopSession, b: WorkshopSession) {
  if (!a.startDate) return b.startDate ? 1 : 0;
  if (!b.startDate) return -1;
  return a.startDate.localeCompare(b.startDate);
}

/**
 * Catalog workshops joined with their next session, in catalog order.
 * TODO: once real dates exist, drop sessions whose end date has passed
 * (and add `cacheLife("days")` so the listing refreshes on its own).
 */
export async function getWorkshopListings(): Promise<WorkshopListing[]> {
  const [catalog, sessions] = await Promise.all([getWorkshopCatalog(), getWorkshopSessions()]);
  return catalog.map((w) => ({
    ...w,
    session:
      sessions.filter((s) => s.workshopId === w.programId).toSorted(bySessionDate)[0] ?? null,
  }));
}
