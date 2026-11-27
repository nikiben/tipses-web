import { cacheTag } from "next/cache";

import { organization } from "@/content/organization";
import type { Organization } from "@/content/types";

import { contentTags } from "./tags";

/** Contact details + social channels. */
export async function getOrganization(): Promise<Organization> {
  "use cache";
  cacheTag(contentTags.organization);
  return organization;
}
