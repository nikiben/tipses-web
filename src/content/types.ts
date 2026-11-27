/**
 * Content model for the TIPSES site.
 *
 * Every page reads its copy through `src/lib/content.ts`, which currently
 * returns the static objects in `src/content/*.ts`. To move to a CMS or API,
 * re-implement those getters — components only depend on these types.
 *
 * `RichText` strings support one inline mark: `*text*` renders as the italic
 * Instrument Serif accent used in the prototype headings.
 */
export type RichText = string;

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface NumberedItem {
  n: string;
  title: string;
  body: string;
}

export interface PathCard extends NumberedItem {
  href: string;
}

export interface KeyValue {
  key: string;
  value: string;
}

export type ProgramCategorySlug = "digital-ai" | "labour-relations" | "leadership-governance";

export interface ProgramCategory {
  slug: ProgramCategorySlug;
  label: string;
  description: string;
}

export interface Program {
  /** 1-based id; drives the `/programs#p-{id}` anchors. */
  id: number;
  category: ProgramCategorySlug;
  title: string;
  /** Shorter title used in the header mega-menu. */
  menuTitle: string;
  format: string;
  /** Card copy on the home page. */
  summary: string;
  /** Expanded copy on the programs page. */
  detail: string;
  audience?: string;
  /** Shows "See upcoming dates" on the programs page. */
  hasDates: boolean;
}

export type WorkshopKind = "seminar" | "workshop";

/* -------------------------------------------------------------------------- */
/*  Catalog — what TIPSES offers (editorial, changes rarely)                  */
/* -------------------------------------------------------------------------- */

export interface Workshop {
  /** Catalog id; matches the related program's id (`/programs#p-{id}`). */
  programId: number;
  kind: WorkshopKind;
  title: string;
  format: string;
  audience?: string;
  /** Short copy on /workshops. */
  summary: string;
  /** Longer copy in the home page accordion (only for featured items). */
  homeSummary?: string;
  /** Listed in the home page "Join an upcoming seminar" accordion. */
  featuredOnHome: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Schedule — when and where a workshop runs, and what it costs              */
/* -------------------------------------------------------------------------- */

export interface SessionLocation {
  city: string;
  country: string;
  venue?: string;
}

export interface Fee {
  amount: number;
  /** ISO 4217 code, e.g. "CAD", "USD", "NGN". */
  currency: string;
  /** e.g. "per participant". */
  unit?: string;
}

/** One scheduled run of a workshop. `null` fields render as "TBA". */
export interface WorkshopSession {
  id: string;
  /** References `Workshop.programId`. */
  workshopId: number;
  /** ISO date `YYYY-MM-DD`. */
  startDate: string | null;
  /** ISO date `YYYY-MM-DD`; omit or null for single-day sessions. */
  endDate?: string | null;
  location: SessionLocation | null;
  fee: Fee | null;
}

/** A catalog workshop joined with its next scheduled session (if any). */
export interface WorkshopListing extends Workshop {
  session: WorkshopSession | null;
}

/* -------------------------------------------------------------------------- */
/*  Metrics — reach figures                                                   */
/* -------------------------------------------------------------------------- */

export interface Stat {
  id: string;
  value: number;
  /** Rendered in the brand colour after the number, e.g. "+". */
  suffix: string;
  label: string;
}

/* -------------------------------------------------------------------------- */
/*  Organization profile — contact details and social channels               */
/* -------------------------------------------------------------------------- */

export type SocialPlatform = "x" | "youtube" | "instagram";

export interface SocialLink {
  platform: SocialPlatform;
  /** Accessible name, e.g. "X (Twitter)". */
  label: string;
  url: string;
}

export interface Organization {
  name: string;
  email: string;
  /** `null` hides the phone everywhere. */
  phone: { display: string; tel: string } | null;
  address: { locality: string; region: string; country: string };
  socials: SocialLink[];
}

export interface Testimonial {
  tag: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface Pillar extends NumberedItem {}

export interface InterestOption {
  value: string;
  title: string;
  subtitle: string;
  messagePlaceholder: string;
}
