import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ProjectCover, accentColor } from "./project-cover";

type Props = { project: Project; large?: boolean };

export function ProjectCard({ project, large = false }: Props) {
  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-xl border border-border bg-surface/60 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[0_24px_60px_-36px_rgb(0_0_0/0.45)]",
        large ? "flex-col lg:flex-row" : "flex-col",
      )}
    >
      <ProjectCover
        project={project}
        className={cn("border-border", large ? "h-60 border-b sm:h-72 lg:h-auto lg:w-[46%] lg:border-r lg:border-b-0" : "h-52 border-b")}
      />
      <div className={cn("flex flex-1 flex-col p-6", large && "lg:p-9")}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11.5px] tracking-wide uppercase" style={{ color: accentColor(project.accent) }}>
            {project.category}
          </p>
          {project.focus.includes("AI") && (
            <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-px text-[11px] text-success">
              <Sparkles className="size-3" aria-hidden />
              Applied AI
            </span>
          )}
        </div>
        <h3 className={cn("mt-3 font-semibold text-fg", large ? "text-2xl sm:text-[1.7rem]" : "text-xl")}>
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-accent"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-fg-muted">{large ? project.summary : project.tagline}</p>

        <ul className="mt-5 space-y-2">
          {project.cardHighlights.map((h) => (
            <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-fg-muted">
              <span className="mt-[9px] h-px w-2.5 shrink-0 bg-fg-subtle" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        {large && project.facts.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
            {project.facts.map((f) => (
              <div key={f.label} className="bg-surface px-3 py-3">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block text-lg font-semibold tracking-tight text-fg">{f.value}</span>
                  <span className="block text-[11.5px] leading-snug text-fg-subtle">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.stack.slice(0, large ? 8 : 5).map((s) => (
              <li key={s}>
                <Badge>{s}</Badge>
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-fg">
            Read case study
            <ArrowUpRight
              className="size-4 text-fg-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
              aria-hidden
            />
          </p>
        </div>
      </div>
    </article>
  );
}
