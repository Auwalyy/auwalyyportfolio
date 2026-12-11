import { Database, LayoutTemplate, Plug, Server, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  wrench: Wrench,
  plug: Plug,
};

export function Skills() {
  return (
    <Section id="skills" aria-labelledby="skills-title" className="border-t border-border">
      <SectionHeading
        id="skills-title"
        index="04"
        eyebrow="Technical skills"
        title="The tools I reach for."
        description="A TypeScript-first stack across web, mobile and backend, chosen for reliability and maintainability."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.05} className="bg-bg p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-surface-2 text-fg-muted">
                  <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="text-[15px] font-semibold text-fg">{group.title}</h3>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <li key={s}>
                    <Badge className="text-[12px] text-fg/85">{s}</Badge>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
