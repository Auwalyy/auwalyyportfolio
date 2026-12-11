import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" aria-labelledby="experience-title" className="border-t border-border">
      <SectionHeading
        id="experience-title"
        index="02"
        eyebrow="Experience"
        title="Where I've been building."
        description="From internships and volunteer work to leading engineering on production products."
      />

      <ol className="relative mt-16 ml-1.5 border-l border-border sm:ml-0 md:ml-[200px]">
        {experience.map((item, i) => (
          <li key={`${item.organization}-${item.role}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span
              className={cn(
                "absolute top-1.5 -left-[5px] size-[9px] rounded-full ring-4 ring-bg",
                item.current ? "bg-accent" : "bg-border-strong",
              )}
              aria-hidden
            />
            <Reveal delay={Math.min(i * 0.04, 0.16)}>
              <p className="font-mono text-xs text-fg-subtle md:absolute md:top-1 md:-left-[200px] md:w-[170px] md:text-right">
                {item.period}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 md:mt-0">
                <h3 className="text-lg font-semibold text-fg">{item.role}</h3>
                {item.current && (
                  <span className="rounded-full border border-accent/30 bg-accent-soft px-2 py-px text-[11px] font-medium text-accent">
                    Current
                  </span>
                )}
                {item.type && (
                  <span className="rounded-full border border-border px-2 py-px text-[11px] text-fg-subtle">{item.type}</span>
                )}
              </div>
              <p className="mt-1 text-[15px] text-fg-muted">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-0.5 text-fg-muted underline-offset-4 hover:text-fg hover:underline"
                  >
                    {item.organization}
                    <ArrowUpRight className="size-3.5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden />
                  </a>
                ) : (
                  item.organization
                )}
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fg-muted">{item.summary}</p>
              <ul className="mt-4 max-w-2xl space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[14.5px] leading-relaxed text-fg-muted">
                    <span className="mt-[9px] h-px w-2.5 shrink-0 bg-fg-subtle" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {item.stack.map((s) => (
                  <li key={s}>
                    <Badge>{s}</Badge>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
