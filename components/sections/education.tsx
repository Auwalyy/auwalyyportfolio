import { Award, GraduationCap, Trophy, Users } from "lucide-react";
import { certifications, education, type Certification } from "@/data/education";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

const kindIcon: Record<Certification["kind"], typeof Award> = {
  Certificate: Award,
  Program: Users,
  Hackathon: Trophy,
};

export function Education() {
  return (
    <Section id="education" aria-labelledby="education-title" className="border-t border-border">
      <SectionHeading id="education-title" index="06" eyebrow="Education" title="Education and certifications." />
      <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="rounded-xl border border-border bg-surface/60 p-6 sm:p-7">
          <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface-2 text-fg-muted">
            <GraduationCap className="size-[18px]" strokeWidth={1.75} aria-hidden />
          </span>
          <h3 className="mt-5 text-xl font-semibold text-fg">{education.degree}</h3>
          <p className="mt-1 text-[15px] text-fg-muted">{education.institution}</p>
          <p className="mt-4 inline-flex rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-fg-subtle">
            {education.period}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface/60">
            {certifications.map((c) => {
              const Icon = kindIcon[c.kind];
              return (
                <li key={c.title} className="flex items-start gap-4 px-6 py-5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-fg-subtle" strokeWidth={1.75} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium text-fg">{c.title}</p>
                    <p className="mt-0.5 text-[13.5px] text-fg-muted">{c.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-fg-subtle">{c.kind}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
