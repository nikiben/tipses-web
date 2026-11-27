import { images } from "../media";
import type { Pillar, RichText } from "../types";

/** "Why choose TIPSES" — shared by Home and About. */
export const whyChoose = {
  eyebrow: "Why choose TIPSES",
  title: "Learning that goes beyond the *training room*" satisfies RichText,
  image: images.officeTraining,
  pillars: [
    {
      n: "01",
      title: "Experienced facilitators",
      body: "Our facilitators and resource persons guide diverse groups, foster meaningful dialogue and simplify complex ideas into practical, actionable skills.",
    },
    {
      n: "02",
      title: "Practical application",
      body: "Thoughtfully crafted programs prioritize practical application, so everyone can thrive in a fast-paced world.",
    },
    {
      n: "03",
      title: "Transformative training",
      body: "Every session is informative and transformative — learners feel supported, challenged and inspired to grow and excel at what they do.",
    },
    {
      n: "04",
      title: "Organizational value",
      body: "We help companies and countries reduce skills shortages, improve productivity and achieve economic goals that raise quality of life.",
    },
  ] satisfies Pillar[],
};

export const aiQuote = {
  text: "The key is to shift from fearing replacement to building resilience and adding value through *human-technology collaboration.*" satisfies RichText,
  attribution: "— TIPSES on preparing the workforce for AI disruption",
};

/** "Develop the talent of tomorrow with us" call-to-action band. */
export const talentCta = {
  title: "Develop the talent of *tomorrow* with us" satisfies RichText,
};
