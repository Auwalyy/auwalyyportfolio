export type SkillGroup = {
  title: string;
  description: string;
  icon: "layout" | "server" | "smartphone" | "database" | "wrench" | "plug";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that are fast, accessible and easy to maintain.",
    icon: "layout",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Zustand", "TanStack Query"],
  },
  {
    title: "Backend",
    description: "APIs and services with clear contracts and validation.",
    icon: "server",
    skills: ["Node.js", "Express", "REST APIs", "Socket.IO", "OpenAPI", "Zod"],
  },
  {
    title: "Mobile",
    description: "Cross-platform apps from one TypeScript codebase.",
    icon: "smartphone",
    skills: ["React Native", "Expo"],
  },
  {
    title: "Database & AI",
    description: "Data models that hold up, and AI features that are actually useful.",
    icon: "database",
    skills: ["MongoDB", "MongoDB Atlas Vector Search", "Image embeddings", "Data modelling"],
  },
  {
    title: "Tools & Infrastructure",
    description: "The workflow that gets code safely into production.",
    icon: "wrench",
    skills: ["Git", "GitHub", "Turborepo", "Vercel", "Render", "Vitest"],
  },
  {
    title: "Integrations",
    description: "Payments and business systems used by real customers.",
    icon: "plug",
    skills: ["Paystack", "Flutterwave", "Odoo APIs"],
  },
];

export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "Build for real users",
    body: "Software is only as good as the problem it solves for the people using it. I test with real users early and let what they do, not what I assume, decide what comes next.",
  },
  {
    title: "Prioritize maintainability",
    body: "Code is read far more often than it is written. I favour clear boundaries, typed contracts and boring solutions that the next engineer can understand quickly.",
  },
  {
    title: "Design systems, not just interfaces",
    body: "A screen is the visible end of a data model, an API and a set of business rules. I design those layers together so the product stays consistent as it grows.",
  },
  {
    title: "Write secure and testable code",
    body: "Authorisation belongs on the server, money is stored as integers, and webhooks are verified. Integration tests cover the paths where mistakes are expensive.",
  },
  {
    title: "Understand the problem before choosing technology",
    body: "The stack follows the problem. I start with users, constraints and failure modes, then pick the simplest tools that handle them well.",
  },
  {
    title: "Deliver iteratively and learn from feedback",
    body: "Small, working releases beat big plans. Shipping in increments makes it cheap to learn, correct course and keep momentum.",
  },
];
