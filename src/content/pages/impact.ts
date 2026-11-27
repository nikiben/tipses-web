import { images } from "../media";
import type { NumberedItem, RichText } from "../types";

export const impactPage = {
  meta: {
    title: "Impact & Success Stories",
    description:
      "How TIPSES Upskilling Inc. helps workers, companies and countries reduce skills shortages, improve productivity and adapt to AI and digital transformation.",
  },
  breadcrumb: "Impact",
  title: "Building resilience for the *future of work*" satisfies RichText,
  heroImage: images.trainingParticipants,
  goals: {
    eyebrow: "What we work toward",
    title: "Outcomes that raise quality of life",
    items: [
      {
        n: "01",
        title: "Reduce skills shortages",
        body: "Upskilling and reskilling that fills skills gaps and meets training needs.",
      },
      {
        n: "02",
        title: "Improve productivity",
        body: "Practical skills that strengthen performance across teams and organizations.",
      },
      {
        n: "03",
        title: "Adapt to AI",
        body: "Helping workers adjust to technological disruption and digital transformation.",
      },
      {
        n: "04",
        title: "Reduce unemployment",
        body: "Skills upgrading that reduces unemployment and underemployment.",
      },
      {
        n: "05",
        title: "Drive economic growth",
        body: "Helping countries achieve economic goals that raise quality of life.",
      },
    ] satisfies NumberedItem[],
  },
  numbers: { eyebrow: "By the numbers", title: "Our reach" },
  stories: { eyebrow: "Success stories", title: "In their words" },
  where: {
    eyebrow: "Where we work",
    title: "From Toronto to the *developing world*" satisfies RichText,
    body: "Based in Toronto, we partner with companies and countries in the developing world, where improving the workforce is essential to economic growth and to reducing unemployment and underemployment.",
    image: {
      ...images.torontoSkyline,
      alt: "Aerial view of the CN Tower and downtown Toronto skyline",
    },
    primary: { label: "Partner with us →", href: "/contact" },
    secondary: { label: "Explore programs", href: "/programs" },
  },
};
