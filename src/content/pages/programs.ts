import type { NumberedItem, RichText } from "../types";

export const programsPage = {
  meta: {
    title: "Programs & Services",
    description:
      "Training programs, workshops and seminars in digital skills and AI literacy, labour relations, leadership and governance from TIPSES Upskilling Inc.",
  },
  breadcrumb: "Programs & services",
  title: "Training built for a *fast-changing* world" satisfies RichText,
  intro:
    "Practical programs in digital skills and AI, labour relations, and leadership and governance — delivered as training programs, workshops and one-week seminars.",
  allLabel: "All programs",
  filterLabel: "Filter programs by category",
  inquireCta: "Inquire about this program →",
  datesCta: "See upcoming dates",
  audienceLabel: "Who should attend",
  delivery: {
    eyebrow: "How we deliver",
    title: "Formats that fit how you learn",
    formats: [
      {
        n: "1",
        title: "Training programs",
        body: "Ongoing skills development in areas like digital empowerment, AI literacy and leadership.",
      },
      {
        n: "2",
        title: "Workshops",
        body: "Focused, practical sessions on cybersecurity, union growth and conflict management.",
      },
      {
        n: "3",
        title: "Seminars & intensives",
        body: "One-week seminars and intensives on collective bargaining, budget defence and food security.",
      },
    ] satisfies NumberedItem[],
  },
  cta: {
    title: "Not sure which program fits your *team?*" satisfies RichText,
    body: "Tell us about your training needs and we’ll get back to you within 48 hours.",
    button: { label: "Talk to us →", href: "/contact" },
  },
};
