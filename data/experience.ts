export type Experience = {
  role: string;
  organization: string;
  url?: string;
  period: string;
  current: boolean;
  type?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Co-founder & Lead Engineer",
    organization: "Product and Client Engineering",
    period: "Jan 2026 — Present",
    current: true,
    summary:
      "Co-founded an engineering practice that designs and ships software for clients and builds its own products. I lead the technical side, from scoping to production.",
    highlights: [
      "Turn client requirements into technical plans, milestones and working releases.",
      "Own architecture decisions and code review across web, mobile and backend work.",
      "Set shared engineering standards: TypeScript monorepos, typed API contracts and repeatable deployments.",
      "Work directly with stakeholders through discovery, delivery and post-launch iteration.",
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "MongoDB", "Turborepo"],
  },
  {
    role: "Full-Stack Developer",
    organization: "Riderr",
    url: "https://riderr.ng",
    period: "2025 — Present",
    current: true,
    summary:
      "Building a logistics platform that connects customers, businesses, independent riders and logistics companies.",
    highlights: [
      "Develop the backend with Node.js, Express and MongoDB, covering delivery, user and operational workflows.",
      "Build the Next.js web applications for customer, rider, logistics company and admin experiences.",
      "Shape product workflows and internal operational tools alongside the team.",
      "Run real-user testing and support partner onboarding to feed issues back into the product.",
      "Collaborate on the mobile apps and handle app store submissions.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Next.js", "TypeScript", "React Native"],
  },
  {
    role: "Frontend Developer",
    organization: "EchoBits Technologies",
    period: "Aug 2025 — Jul 2026",
    current: false,
    summary: "Built and maintained client-facing web interfaces as part of the product team.",
    highlights: [
      "Built responsive, accessible interfaces in React and Next.js with TypeScript.",
      "Integrated REST APIs and handled loading, error and empty states across product screens.",
      "Worked with designers and backend engineers to turn requirements into shippable features.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    role: "React Native Developer",
    organization: "Hastro World",
    period: "2024",
    current: false,
    summary: "Developed cross-platform mobile app features with React Native.",
    highlights: [
      "Built mobile screens and flows, including navigation, forms and state management.",
      "Connected the app to backend APIs and handled data loading on mobile networks.",
    ],
    stack: ["React Native", "JavaScript", "REST APIs"],
  },
  {
    role: "Frontend Developer Intern",
    organization: "Steamledge Limited",
    period: "2024",
    current: false,
    summary: "Contributed to frontend projects within a professional engineering team.",
    highlights: [
      "Built UI components and pages from designs under senior engineers' guidance.",
      "Worked within Git-based workflows and code review.",
    ],
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    role: "Volunteer Frontend Developer",
    organization: "BelSoft System",
    period: "Sep 2024 — Jan 2025",
    current: false,
    type: "Volunteer",
    summary: "Volunteered frontend development time on the team's web projects.",
    highlights: [
      "Implemented frontend features and fixed UI issues across the team's web projects.",
      "Collaborated remotely with other contributors to ship improvements.",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS"],
  },
];
