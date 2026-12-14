import { Boxes, Database, Sparkles, Workflow, type LucideIcon } from "lucide-react";

export const SITE = {
  name: "Axion Group Limited",
  brand: "AXION",
  brandSub: "GROUP LIMITED",
  domain: "axiongroupltd.net",
  url: "https://axiongroupltd.net",
  email: "axion2026group@gmail.com",
  registryUrl: "https://www.e-services.cr.gov.hk/",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Unit%20903%2C%209%2FF%2C%20Cameron%20Comm%20Centre%2C%20458-468%20Hennessy%20Road%2C%20Causeway%20Bay%2C%20Hong%20Kong",
} as const;

export const NAVIGATION = [
  { label: "Expertise", href: "/#expertise" },
  { label: "Approach", href: "/#approach" },
  { label: "Company", href: "/#company" },
  { label: "Contact", href: "/#contact" },
] as const;

export const TICKER_ITEMS = [
  "AI strategy",
  "Intelligent automation",
  "Data & knowledge systems",
  "AI product engineering",
  "Responsible by design",
] as const;

export type Service = {
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    index: "01 / 04",
    icon: Sparkles,
    title: "AI strategy & advisory",
    description:
      "Clarity before code. We map the highest-value AI opportunities, shape a realistic roadmap and help leadership make confident decisions.",
    tags: ["Opportunity mapping", "AI roadmap", "Governance & risk"],
  },
  {
    index: "02 / 04",
    icon: Workflow,
    title: "Intelligent automation",
    description:
      "We remove friction from everyday work. AI-assisted workflows and agents connect systems, handle routine tasks and free people for judgement.",
    tags: ["Workflow design", "AI agents & copilots", "Process integration"],
  },
  {
    index: "03 / 04",
    icon: Database,
    title: "Data & knowledge systems",
    description:
      "Make the organisation's knowledge usable. We build data pipelines and retrieval systems that surface the right information at the right moment.",
    tags: ["Data foundations", "Knowledge assistants", "Analytics enablement"],
  },
  {
    index: "04 / 04",
    icon: Boxes,
    title: "AI products & integration",
    description:
      "From concept to adoption. We design, build and integrate AI features into the products and platforms your customers actually use.",
    tags: ["Product discovery", "Prototyping & build", "API integration"],
  },
];

export const ABOUT_PARAGRAPHS = [
  "We bring strategy, design, data and engineering into one conversation. That means fewer hand-offs, clearer decisions and systems that make sense to the people who use them.",
  "We are at the beginning of our story. That is exactly why we are deliberate about the work we take on and serious about the outcomes we promise.",
] as const;

export const VALUES = [
  {
    index: "01",
    title: "Clarity over hype",
    text: "We explain what is possible, what is practical and what is still uncertain—in plain language.",
  },
  {
    index: "02",
    title: "Outcomes over demos",
    text: "We measure success by what changes in the real world, not by the polish of a prototype.",
  },
  {
    index: "03",
    title: "Responsibility by design",
    text: "Trust, privacy and human judgement are part of the architecture, not an afterthought.",
  },
] as const;

export const STEPS = [
  {
    index: "01",
    label: "Understand",
    title: "Discover",
    text: "We start with the goal, not the tool. Together we map the context, constraints and the use cases worth pursuing.",
  },
  {
    index: "02",
    label: "Shape",
    title: "Design",
    text: "We turn priorities into a concrete solution: architecture, prototype, success measures and a plan you can trust.",
  },
  {
    index: "03",
    label: "Make",
    title: "Build",
    text: "We deliver in short, visible iterations—integrating with your systems, testing with real users and hardening as we go.",
  },
  {
    index: "04",
    label: "Grow",
    title: "Evolve",
    text: "We measure what matters, refine what works and help your team own the system after launch.",
  },
] as const;

export type CompanyFact = {
  label: string;
  value: string;
  mono?: boolean;
  wide?: boolean;
};

export const COMPANY_FACTS: CompanyFact[] = [
  { label: "Legal name", value: "Axion Group Limited", wide: true },
  { label: "Legal form", value: "Limited company" },
  { label: "Jurisdiction", value: "Hong Kong SAR" },
  { label: "Status", value: "Body corporate" },
  { label: "Incorporated", value: "4 December 2026" },
  { label: "Company number", value: "81878424", mono: true, wide: true },
  { label: "Business Registration No.", value: "81878424-000-12-26-6", mono: true, wide: true },
  { label: "Business registration valid", value: "4 December 2026 – 3 December 2027", wide: true },
  {
    label: "Registered office",
    value: "Unit 903, 9/F, Cameron Comm Centre,\n458–468 Hennessy Road, Causeway Bay,\nHong Kong",
    wide: true,
  },
];

export const ADDRESS_LINES = [
  "Unit 903, 9/F, Cameron Comm Centre",
  "458–468 Hennessy Road, Causeway Bay",
  "Hong Kong",
] as const;

export const PRIVACY_PARAGRAPHS = [
  "This website is a static informational site. It does not set cookies, run analytics or track visitors.",
  "If you contact us by email, we use the details you provide—such as your name, email address and message—solely to respond to your enquiry and maintain our business relationship. We do not sell your personal data.",
] as const;
