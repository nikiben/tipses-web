import { cacheTag } from "next/cache";

import { reachStats } from "@/content/metrics";
import type { Stat } from "@/content/types";

import { contentTags } from "./tags";

/** Reach figures (Home, Impact). */
export async function getReachStats(): Promise<Stat[]> {
  "use cache";
  cacheTag(contentTags.metrics);
  return reachStats;
}
