import { principles } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

export function Philosophy() {
  return (
    <Section id="philosophy" aria-labelledby="philosophy-title" className="border-t border-border">
      <SectionHeading
        id="philosophy-title"
        index="05"
        eyebrow="Principles"
        title="How I think about engineering."
        description="The principles behind the decisions in my work."
      />
      <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={(i % 3) * 0.05} className="border-t border-border-strong pt-5">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-fg">{p.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-fg-muted">{p.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
