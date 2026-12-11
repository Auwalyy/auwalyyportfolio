"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { projectFocuses, type Project, type ProjectFocus } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

type Filter = "All" | ProjectFocus;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();
  const filters: Filter[] = ["All", ...projectFocuses.filter((f) => projects.some((p) => p.focus.includes(f)))];
  const visible = filter === "All" ? projects : projects.filter((p) => p.focus.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects by focus" className="flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.focus.includes(f)).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "inline-flex h-8 items-center gap-2 rounded-md border px-3 text-[13px] transition-colors",
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-border bg-surface/50 text-fg-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {f}
              <span className={cn("font-mono text-[11px]", active ? "text-bg/60" : "text-fg-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <LayoutGroup>
        <motion.ul layout={!reduce} className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => {
              const large = i === 0 && project.featured && project.focus.includes("AI");
              return (
                <motion.li
                  key={project.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(large && "md:col-span-2")}
                >
                  <ProjectCard project={project} large={large} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </div>
  );
}
