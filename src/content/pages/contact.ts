import { images } from "../media";
import type { InterestOption, NumberedItem, RichText } from "../types";

export const interestOptions: InterestOption[] = [
  {
    value: "organization",
    title: "Training for my organization",
    subtitle: "Upskill or reskill a team",
    messagePlaceholder: "Tell us about your team, goals and timeline",
  },
  {
    value: "seminar",
    title: "Registering for a seminar",
    subtitle: "Workshops and one-week seminars",
    messagePlaceholder: "Which seminar are you interested in, and for how many participants?",
  },
  {
    value: "individual",
    title: "Developing my own skills",
    subtitle: "Digital, AI and leadership",
    messagePlaceholder: "Tell us about the skills you want to build",
  },
  {
    value: "partner",
    title: "Partnering with TIPSES",
    subtitle: "Collaborations and programs",
    messagePlaceholder: "Tell us about your organization and the partnership you have in mind",
  },
];

export const formCopy = {
  interestLabel: "I’m interested in",
  name: { label: "Full name", placeholder: "Jane Doe" },
  email: { label: "Email", placeholder: "jane@organization.org" },
  organization: { label: "Organization", placeholder: "Optional" },
  country: { label: "Country", placeholder: "Optional" },
  participants: { label: "Number of participants", placeholder: "1" },
  message: { label: "Message", placeholder: "Tell us about your goals" },
  submit: "Send inquiry →",
  successTitle: "Thank you.",
  successBody: "We’ll review your message and get back to you within 48 hours.",
  reset: "Send another message",
};

export const contactPage = {
  meta: {
    title: "Contact",
    description:
      "Contact TIPSES Upskilling Inc. in Toronto about training for your organization, seminar registration, skills development or partnerships.",
  },
  breadcrumb: "Contact",
  title: "Let’s talk about your *training needs*" satisfies RichText,
  intro:
    "Tell us a few details about your goals. We’ll review your message and get back to you within 48 hours.",
  labels: { email: "Email", phone: "Phone", office: "Office" },
  next: {
    title: "What happens *next*" satisfies RichText,
    steps: [
      {
        n: "01",
        title: "Send your inquiry",
        body: "Share your goals, audience and any timelines.",
      },
      {
        n: "02",
        title: "We review it",
        body: "Our team reviews your message and gets back to you within 48 hours.",
      },
      {
        n: "03",
        title: "Plan your training",
        body: "We discuss the right program, format and next steps with you.",
      },
    ] satisfies NumberedItem[],
  },
  office: {
    image: images.torontoSkyline,
    eyebrow: "Head office",
  },
};
