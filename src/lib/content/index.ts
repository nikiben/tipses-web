/**
 * Content access layer — the CMS swap point.
 *
 * Each module owns one content domain and its cache tag:
 *   pages.ts         editorial page copy, form copy, shared sections, testimonials
 *   navigation.ts    header/footer copy, logo
 *   catalog.ts       programs and workshops (what is offered)
 *   schedule.ts      workshop sessions: dates, locations, fees (when/where/how much)
 *   organization.ts  contact details and social channels
 *   metrics.ts       reach figures
 * Re-implement a module's getters against a CMS/API returning the same types
 * (src/content/types.ts); components don't change.
 */
export * from "./catalog";
export * from "./metrics";
export * from "./navigation";
export * from "./organization";
export * from "./pages";
export * from "./schedule";
export { contentTags } from "./tags";
