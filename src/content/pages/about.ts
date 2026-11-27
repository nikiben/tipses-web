import { images } from "../media";
import type { NumberedItem, PathCard, RichText } from "../types";

export const aboutPage = {
  meta: {
    title: "About",
    description:
      "TIPSES Upskilling Inc. is a Toronto-based company partnering with companies and countries in the developing world to unlock the workforce’s full potential through upskilling and reskilling.",
  },
  breadcrumb: "About",
  title: "Unlocking the workforce’s *full potential*" satisfies RichText,
  intro:
    "TIPSES Upskilling Inc. is a Toronto-based company partnering with companies and countries in the developing world to strengthen workforce skills through upskilling and reskilling.",
  heroImages: {
    primary: images.torontoSkyline,
    primaryBadge: "Headquartered in Toronto, Canada",
    secondary: images.learnersCollaborating,
  },
  mission: {
    eyebrow: "Our mission",
    title:
      "We empower individuals and organizations through *transformative training* that fuels growth and capability." satisfies RichText,
    paragraphs: [
      "We enhance workforce skills through upskilling and reskilling initiatives that address skills shortages, improve productivity, fill skills gaps and meet training needs.",
      "Our training helps workers adjust to technological disruption, particularly AI and digital transformation. Skills upgrading is crucial to reducing unemployment and underemployment — especially in developing countries, where improving the workforce is essential to economic growth.",
      "We help companies and countries reduce skills shortages, improve productivity and achieve economic goals that raise quality of life.",
    ],
  },
  approach: {
    eyebrow: "Our approach",
    title: "Three ways we build capability",
    link: { label: "See our programs →", href: "/programs" },
    items: [
      {
        n: "01",
        title: "Upskilling",
        body: "Strengthening existing skills to improve productivity and performance.",
      },
      {
        n: "02",
        title: "Reskilling",
        body: "Helping workers adapt to AI, automation and digital transformation.",
      },
      {
        n: "03",
        title: "Capacity building",
        body: "AI literacy, leadership development and human capacity programs aligned with global skills trends.",
      },
    ] satisfies NumberedItem[],
  },
  serve: {
    eyebrow: "Who we serve",
    title: "Training for every stage of the workforce",
    items: [
      {
        n: "01",
        title: "Individuals",
        body: "Build practical, future-ready skills to adapt to AI and digital change.",
        href: "/programs#digital-ai",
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
        href: "/programs#labour-relations",
      },
      {
        n: "04",
        title: "Governments & partners",
        body: "Capacity building for public officials and workforce development across the developing world.",
        href: "/programs#leadership-governance",
      },
    ] satisfies PathCard[],
  },
  cta: {
    primary: { label: "Inquire about training →", href: "/contact" },
    secondary: { label: "Explore programs", href: "/programs" },
  },
};
