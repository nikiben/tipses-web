import type { LinkItem } from "./types";

/** Header and footer copy. Contact details and socials live in `organization.ts`. */

export type NavKey = "home" | "about" | "programs" | "workshops" | "impact" | "contact";

export const headerNav = {
  about: {
    label: "About",
    items: [
      { label: "Who we are", description: "Our mission and approach", href: "/about" },
      {
        label: "Why TIPSES",
        description: "Facilitators and practical learning",
        href: "/about#why",
      },
      { label: "Impact", description: "Success stories and outcomes", href: "/impact" },
    ],
  },
  programs: {
    label: "Programs",
    href: "/programs",
    feature: {
      eyebrow: "Upcoming seminar",
      title: "Collective Bargaining",
      cta: "See workshops →",
      href: "/workshops",
    },
  },
  links: [
    { key: "workshops", label: "Workshops", href: "/workshops" },
    { key: "impact", label: "Impact", href: "/impact" },
    { key: "contact", label: "Contact", href: "/contact" },
  ] satisfies (LinkItem & { key: NavKey })[],
  cta: { label: "Inquire about training", shortLabel: "Inquire", href: "/contact" },
};

export const footer = {
  blurb:
    "Filling the skills gap; unlocking tomorrow’s potential. Upskilling and reskilling for individuals, organizations and the developing world.",
  exploreTitle: "Explore",
  explore: [
    { label: "About", href: "/about" },
    { label: "Programs & services", href: "/programs" },
    { label: "Workshops", href: "/workshops" },
    { label: "Impact", href: "/impact" },
    { label: "Contact", href: "/contact" },
  ] satisfies LinkItem[],
  contactTitle: "Contact",
  copyright: "© 2026 TIPSES Upskilling Inc. All rights reserved.",
};
