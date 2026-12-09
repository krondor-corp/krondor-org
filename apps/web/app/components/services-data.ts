export type Service = {
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    title: "Fractional CTO",
    summary:
      "Senior technical leadership for startups that need it before they need it full time.",
    details: [
      "Technical strategy, roadmap, and architecture decisions",
      "Build-vs-buy, vendor, and stack selection",
      "Hiring, team setup, and engineering process",
      "Technical diligence and support for fundraising",
    ],
  },
  {
    title: "Engineering consulting",
    summary:
      "Focused, hands-on help with the hard parts of a system: design it, review it, or build it.",
    details: [
      "Architecture reviews and technical audits",
      "AI and agent systems, MCP servers, and LLM integrations",
      "Platform, infrastructure, and deployment",
      "Prototypes and MVPs",
    ],
  },
  {
    title: "App development",
    summary:
      "Web, desktop, and mobile apps taken from concept through release on the App Store and other platforms.",
    details: [
      "Full-stack web applications",
      "Cross-platform desktop and mobile apps",
      "App Store submission and release management",
    ],
  },
];
