import { cacheTag } from "next/cache";

import { images } from "@/content/media";
import { footer, headerNav } from "@/content/navigation";

import { contentTags } from "./tags";

/** Header + footer copy and the logo. */
export async function getNavigation() {
  "use cache";
  cacheTag(contentTags.navigation);
  return { headerNav, footer, logo: images.logo };
}
