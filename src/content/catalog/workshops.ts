import type { Workshop } from "../types";

/** Workshop catalog. Dates, locations and fees live in `../schedule.ts`. */
export const workshops: Workshop[] = [
  {
    programId: 6,
    kind: "seminar",
    title: "Collective Bargaining",
    format: "One-week seminar",
    audience: "Labour unions, management teams and government labour board members.",
    summary:
      "The mechanics of collective bargaining: preparation, issuing a notice to bargain, effective negotiation, resolving disputes at impasse and conciliation strategies.",
    homeSummary:
      "Covers the mechanics of collective bargaining, preparation, issuing a notice to bargain, conducting effective negotiations, resolving disputes at impasse and conciliation strategies.",
    featuredOnHome: true,
  },
  {
    programId: 9,
    kind: "seminar",
    title: "Budget Defence in Congress / National Assembly",
    format: "One-week intensive",
    audience: "Government leaders and officials who present and defend budget requests.",
    summary:
      "Communication and presentation, analytical and financial, and political and interpersonal skills for a compelling, persuasive budget defence.",
    homeSummary:
      "Develops communication and presentation, analytical and financial, and political and interpersonal skills so your budget defence is compelling and persuasive.",
    featuredOnHome: true,
  },
  {
    programId: 10,
    kind: "seminar",
    title: "Tackling Food Insecurity in Africa",
    format: "One-week seminar",
    audience:
      "Government officials, policymakers, farmers, herders, agricultural experts and other stakeholders.",
    summary:
      "Strategies to improve agricultural productivity, strengthen value chains, address policy barriers, harness innovation, build partnerships and resolve farmer–herder conflict.",
    homeSummary:
      "Explores strategies to improve agricultural productivity, strengthen value chains, address policy barriers, harness innovation, build partnerships and resolve farmer–herder conflict.",
    featuredOnHome: true,
  },
  {
    programId: 5,
    kind: "workshop",
    title: "Best Labour Practices for Enhancing Industrial Harmony",
    format: "Open training",
    audience: "Labour leaders and administrators.",
    summary:
      "Effective negotiation and agreement, robust enforcement and strategies to increase productivity.",
    homeSummary:
      "Explores essential labour practices including effective negotiation and agreement, robust enforcement and strategies to increase productivity.",
    featuredOnHome: true,
  },
  {
    programId: 3,
    kind: "workshop",
    title: "Cybersecurity Management Training",
    format: "Workshop series",
    audience: "Cybersecurity teams in organizations and government agencies.",
    summary: "Practical workshops to implement effective cyber risk management.",
    featuredOnHome: false,
  },
  {
    programId: 4,
    kind: "workshop",
    title: "Growing Trade Union Membership in a Digital and Global Economy",
    format: "Workshop",
    audience: "Trade union leaders and organizers.",
    summary:
      "Strategies to strengthen existing functions, engage members and broaden services and benefits for workers.",
    featuredOnHome: false,
  },
  {
    programId: 7,
    kind: "workshop",
    title: "Conflict Prevention, Resolution & Management",
    format: "Workshop",
    summary:
      "Effective conflict strategies that foster economic and industrial sustainability and development.",
    featuredOnHome: false,
  },
];
