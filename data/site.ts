function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Auwalu Muhammad Izziddin",
  shortName: "Auwalu",
  brand: "Auwalu.dev",
  url: resolveSiteUrl(),
  role: "Full-Stack Software Engineer",
  location: "Kano, Nigeria",
  availability: "Open to remote opportunities",
  email: "auwaluizziddin2212@gmail.com",
  github: "https://github.com/Auwalyy",
  githubHandle: "Auwalyy",
  linkedin: "https://linkedin.com/in/auwalu-muhammad-izziddin-a269b6305",
  resume: "/resume/Auwalu-Muhammad-Izziddin-Resume.pdf",
  headline: "I build software that solves real-world problems.",
  intro:
    "I'm Auwalu, a Full-Stack Software Engineer building scalable web and mobile applications, backend systems and AI-powered products. I enjoy transforming complex problems into reliable, practical software.",
  description:
    "Full-Stack Software Engineer in Kano, Nigeria, building scalable web and mobile applications, backend systems and AI-powered products with TypeScript, Next.js, Node.js, React Native and MongoDB.",
  keywords: [
    "Auwalu Muhammad Izziddin",
    "Full-Stack Software Engineer",
    "Software Engineer Nigeria",
    "Kano",
    "Next.js",
    "Node.js",
    "TypeScript",
    "React Native",
    "MongoDB",
    "Applied AI",
    "Remote software engineer",
  ],
} as const;

export type NavItem = { label: string; href: string; id: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Contact", href: "/#contact", id: "contact" },
];
