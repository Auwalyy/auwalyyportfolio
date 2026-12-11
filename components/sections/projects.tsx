import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/animations/reveal";

export function Projects() {
  return (
    <Section id="projects" aria-labelledby="projects-title" className="border-t border-border">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Selected work"
          title="Products I've built and shipped."
          description="Each project links to a case study covering the problem, architecture, key decisions and what was hard."
        />
        <Link
          href="/projects"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
        >
          All case studies
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
      <Reveal delay={0.05} className="mt-12">
        <ProjectGrid projects={projects} />
      </Reveal>
    </Section>
  );
}
