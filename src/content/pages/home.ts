import { images } from "../media";
import type { KeyValue, PathCard, RichText } from "../types";

export const homePage = {
  meta: {
    title: "Filling the skills gap",
    description:
      "TIPSES Upskilling Inc. is a Toronto-based company delivering upskilling and reskilling, AI literacy, digital skills, leadership and labour-relations training for organizations and countries in the developing world.",
  },
  hero: {
    badge: "Training for individuals, organizations & communities",
    title: "Filling the skills gap; unlocking *tomorrow’s* potential" satisfies RichText,
    intro:
      "We empower individuals and organizations through transformative training that fuels growth and capability — upskilling and reskilling the workforce for an era of AI and digital transformation.",
    ctas: [
      { kicker: "I want to", label: "Grow my career", href: "/#programs", variant: "dark" },
      { kicker: "We want to", label: "Train our team", href: "/#contact", variant: "light" },
    ] as const,
    panel: {
      eyebrow: "Your path forward",
      whatWeDo: { eyebrow: "What we do", lines: ["Upskilling.", "Reskilling.", "AI literacy."] },
      steps: [
        { n: "01", label: "Learn" },
        { n: "02", label: "Grow", image: images.facilitatorGroup },
        { n: "03", label: "Advance", image: images.torontoSkyline },
      ],
    },
  },
  paths: {
    title: "Find your path into TIPSES",
    intro: "Whether you’re building your own skills or developing a whole workforce, start here.",
    items: [
      {
        n: "01",
        title: "Individuals",
        body: "Build practical, future-ready skills to adapt to AI and digital change.",
        href: "/programs",
      },
      {
        n: "02",
        title: "Organizations",
        body: "Upskill and reskill teams to close skills gaps and improve productivity.",
        href: "/contact",
      },
      {
        n: "03",
        title: "Employers & industry",
        body: "Labour relations, leadership and cybersecurity training for your workforce.",
        href: "/programs",
      },
      {
        n: "04",
        title: "Partners & collaborators",
        body: "Work with us on workforce development across the developing world.",
        href: "/#contact",
      },
    ] satisfies PathCard[],
  },
  about: {
    eyebrow: "About TIPSES",
    title:
      "A Toronto-based company partnering with companies and countries in the developing world to *unlock the workforce’s full potential.*" satisfies RichText,
    image: images.learnersCollaborating,
    paragraphs: [
      "We enhance workforce skills through upskilling and reskilling initiatives that address skills shortages, improve productivity, fill skills gaps and meet training needs.",
      "Our training helps workers adjust to technological disruption, particularly AI and digital transformation. Skills upgrading is crucial to reducing unemployment and underemployment — especially in developing countries, where improving the workforce is essential to economic growth.",
    ],
    approach: [
      {
        key: "Upskilling",
        value: "Strengthening existing skills to improve productivity and performance.",
      },
      {
        key: "Reskilling",
        value: "Helping workers adapt to AI, automation and digital transformation.",
      },
      {
        key: "Capacity",
        value:
          "AI literacy, leadership development and human capacity programs aligned with global skills trends.",
      },
    ] satisfies KeyValue[],
    link: { label: "Read our full story →", href: "/about" },
  },
  programs: {
    eyebrow: "Programs & services",
    title: "Training built for a fast-changing world",
    allLabel: "All",
    filterLabel: "Filter programs",
    learnMore: "Learn more →",
  },
  workshops: {
    eyebrow: "Upcoming workshops & seminars",
    title: "Join an upcoming seminar",
    link: { label: "View all workshops →", href: "/workshops" },
    // PLACEHOLDER: confirm with client — shown on the page until dates are confirmed.
    placeholderNote:
      "PLACEHOLDER — dates, locations and fees to be confirmed by TIPSES. Seminar titles, formats and audiences are from tipses.ca.",
    dateTba: "Date TBA",
    locationTba: "Location TBA",
    audienceLabel: "Who should attend:",
    feeLabel: "Fee:",
    registerCta: { label: "Register interest →", href: "/workshops" },
  },
  impact: {
    eyebrow: "Impact & success stories",
  },
  contact: {
    eyebrow: "Let’s work together",
    intro:
      "Tell us a few details about your training needs. We’ll review your message and get back to you within 48 hours.",
    tags: [
      "Explore programs",
      "Inquire about training",
      "Register for a seminar",
      "Become a partner",
    ],
  },
};
