/**
 * Cache tags per content domain. A CMS webhook can call `revalidateTag(tag)`
 * to refresh only what changed (e.g. a new workshop date → "schedule").
 */
export const contentTags = {
  pages: "content:pages",
  navigation: "content:navigation",
  catalog: "content:catalog",
  schedule: "content:schedule",
  organization: "content:organization",
  metrics: "content:metrics",
  testimonials: "content:testimonials",
} as const;
