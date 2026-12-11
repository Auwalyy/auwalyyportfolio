import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { ProjectGrid } from "@/components/projects/project-grid";
import { FadeIn } from "@/components/animations/fade-in";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies of products built by Auwalu Muhammad Izziddin: an AI-powered textile marketplace, a logistics platform and travel operations software.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section className="relative pt-32 pb-24 sm:pt-40 sm:pb-32" aria-labelledby="projects-page-title">
      <div className="ambient pointer-events-none absolute inset-0 -z-10 h-[500px]" aria-hidden />
      <Container>
        <FadeIn className="max-w-2xl">
          <p className="font-mono text-xs tracking-wider text-accent uppercase">Case studies</p>
          <h1 id="projects-page-title" className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            Selected work
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">
            Production products and systems I&apos;ve designed and built: the problem, the architecture, the decisions and
            the trade-offs.
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="mt-14">
          <ProjectGrid projects={projects} />
        </FadeIn>
      </Container>
    </section>
  );
}
