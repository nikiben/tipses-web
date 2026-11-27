import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

/** Public routes only — `/design-system` is intentionally excluded. */
const routes = ["", "/about", "/programs", "/workshops", "/impact", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
