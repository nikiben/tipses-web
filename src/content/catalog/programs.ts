import type { Program, ProgramCategory } from "../types";

export const programCategories: ProgramCategory[] = [
  {
    slug: "digital-ai",
    label: "Digital & AI",
    description:
      "Skills for AI and digital transformation — from digital empowerment to cyber risk management.",
  },
  {
    slug: "labour-relations",
    label: "Labour relations",
    description:
      "Negotiation, bargaining and conflict skills for unions, management and labour administrators.",
  },
  {
    slug: "leadership-governance",
    label: "Leadership & governance",
    description:
      "Capacity building for leaders and public officials facing rapid economic and technological change.",
  },
];

export const programs: Program[] = [
  {
    id: 1,
    category: "digital-ai",
    title: "Digital Empowerment",
    menuTitle: "Digital Empowerment",
    format: "Training program",
    summary:
      "Dynamic digital skills training that fosters resilience, adaptability and collaborative tech skills, turning fear of disruption into opportunities for growth.",
    detail:
      "Dynamic digital skills training that fosters resilience, adaptability and collaborative tech skills, turning fear of disruption into opportunities for growth.",
    hasDates: false,
  },
  {
    id: 2,
    category: "digital-ai",
    title: "AI Literacy & Digital Skills",
    menuTitle: "AI Literacy & Digital Skills",
    format: "Training program",
    summary:
      "Ongoing training that helps workers manage AI disruption, develop complementary human skills and actively engage with AI tools.",
    detail:
      "Ongoing training that helps workers manage AI disruption, develop complementary human skills and actively engage with AI tools — shifting from fearing replacement to building resilience through human-technology collaboration.",
    hasDates: false,
  },
  {
    id: 3,
    category: "digital-ai",
    title: "Cybersecurity Management Training",
    menuTitle: "Cybersecurity Management Training",
    format: "Workshop series",
    summary:
      "Workshops for cybersecurity teams in organizations and government agencies to implement effective cyber risk management.",
    detail: "Workshops for cybersecurity teams to implement effective cyber risk management.",
    audience: "Cybersecurity teams in organizations and government agencies.",
    hasDates: true,
  },
  {
    id: 4,
    category: "labour-relations",
    title: "Growing Trade Union Membership in a Digital and Global Economy",
    menuTitle: "Growing Trade Union Membership",
    format: "Workshop",
    summary:
      "Strategies that help unions strengthen existing functions, engage members and broaden services and benefits for workers.",
    detail:
      "Strategies that help unions strengthen existing functions, engage members and broaden services and benefits for workers.",
    audience: "Trade union leaders and organizers.",
    hasDates: true,
  },
  {
    id: 5,
    category: "labour-relations",
    title: "Best Labour Practices for Enhancing Industrial Harmony",
    menuTitle: "Best Labour Practices for Enhancing Industrial Harmony",
    format: "Open training program",
    summary:
      "Equips labour leaders and administrators with negotiation, communication and conflict-resolution skills that build industrial harmony.",
    detail:
      "Explores essential labour practices including effective negotiation and agreement, robust enforcement and strategies to increase productivity — equipping participants with communication and conflict-resolution skills that build industrial harmony.",
    audience: "Labour leaders and administrators.",
    hasDates: true,
  },
  {
    id: 6,
    category: "labour-relations",
    title: "Collective Bargaining",
    menuTitle: "Collective Bargaining",
    format: "One-week seminar",
    summary:
      "From preparation and notice to bargain through negotiation, impasse and conciliation strategies.",
    detail:
      "Covers the mechanics of collective bargaining, preparation, issuing a notice to bargain, conducting effective negotiations, resolving disputes at impasse and conciliation strategies.",
    audience: "Labour unions, management teams and government labour board members.",
    hasDates: true,
  },
  {
    id: 7,
    category: "labour-relations",
    title: "Conflict Prevention, Resolution & Management",
    menuTitle: "Conflict Prevention, Resolution & Management",
    format: "Workshop",
    summary:
      "Effective conflict strategies that foster economic and industrial sustainability and development.",
    detail:
      "Effective conflict strategies that foster economic and industrial sustainability and development.",
    hasDates: true,
  },
  {
    id: 8,
    category: "leadership-governance",
    title: "Leadership Development",
    menuTitle: "Leadership Development",
    format: "Training program",
    summary:
      "Human capacity development that prepares leaders for rapid economic and technological shifts and aligns them with global skills trends.",
    detail:
      "Human capacity development that prepares leaders for rapid economic and technological shifts and aligns them with global skills trends.",
    hasDates: false,
  },
  {
    id: 9,
    category: "leadership-governance",
    title: "Budget Defence in Congress / National Assembly",
    menuTitle: "Budget Defence in Congress",
    format: "One-week intensive",
    summary:
      "An intensive building the communication, analytical, financial and political skills a persuasive budget defence requires.",
    detail:
      "Develops communication and presentation, analytical and financial, and political and interpersonal skills so your budget defence is compelling and persuasive.",
    audience: "Government leaders and officials who present and defend budget requests.",
    hasDates: true,
  },
  {
    id: 10,
    category: "leadership-governance",
    title: "Tackling Food Insecurity in Africa",
    menuTitle: "Tackling Food Insecurity in Africa",
    format: "One-week seminar",
    summary:
      "Strategies for productivity, value chains, policy, innovation, partnerships and farmer–herder conflict resolution.",
    detail:
      "Explores strategies to improve agricultural productivity, strengthen value chains, address policy barriers, harness innovation, build partnerships and resolve farmer–herder conflict.",
    audience:
      "Government officials, policymakers, farmers, herders, agricultural experts and other stakeholders.",
    hasDates: true,
  },
];
