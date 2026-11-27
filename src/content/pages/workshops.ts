import type { RichText, WorkshopKind } from "../types";

export const workshopFilters: { key: "all" | WorkshopKind; label: string }[] = [
  { key: "all", label: "All" },
  { key: "seminar", label: "Seminars & intensives" },
  { key: "workshop", label: "Workshops & training" },
];

export const workshopsPage = {
  meta: {
    title: "Upcoming Workshops & Seminars",
    description:
      "Upcoming seminars, intensives and workshops from TIPSES Upskilling Inc. on collective bargaining, budget defence, food security, labour practices and cybersecurity.",
  },
  breadcrumb: "Workshops",
  title: "Upcoming workshops & *seminars*" satisfies RichText,
  intro:
    "Open seminars and workshops for labour leaders, public officials, cybersecurity teams and professionals. Register your interest and we’ll share dates, location and fees.",
  filterLabel: "Filter by format",
  notice: "New dates are announced regularly. Register your interest to hear first.",
  dateLabel: "Date",
  tbaLabel: "TBA",
  locationTba: "Location TBA",
  audienceLabel: "Who should attend:",
  feeLabel: "Fee:",
  registerCta: "Register interest →",
  detailsCta: "Program details",
  organizations: {
    eyebrow: "For organizations",
    title: "Training for your *team*" satisfies RichText,
    body: "Interested in a program for your organization or agency? Tell us about your training needs and we’ll get back to you within 48 hours.",
    button: { label: "Inquire about training →", href: "/contact" },
  },
  modal: {
    eyebrow: "Register interest",
    submit: "Send →",
    success: "Thank you. We’ll be in touch with dates, location and fees within 48 hours.",
  },
};
