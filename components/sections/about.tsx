import { site } from "@/data/site";
import { education } from "@/data/education";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

const facts = [
  { label: "Based in", value: site.location },
  { label: "Building software since", value: "2024" },
  { label: "Currently", value: "Co-founder & Lead Engineer · Full-Stack Developer at Riderr" },
  { label: "Focus", value: "Full-stack products, backend architecture, applied AI" },
  { label: "Education", value: `${education.degree}, ${education.institution} (${education.period.replace("Expected ", "exp. ")})` },
  { label: "Working style", value: "Remote-friendly, async-first, comfortable owning outcomes" },
];

export function About() {
  return (
    <Section id="about" aria-labelledby="about-title" className="border-t border-border">
      <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" index="01" eyebrow="About" title="Engineering for the problems in front of me." />
          <Reveal delay={0.05} className="mt-8 space-y-5 text-[15.5px] leading-[1.75] text-fg-muted sm:text-base">
            <p>
              I&apos;m a full-stack software engineer from Kano, Nigeria. I&apos;ve been building software professionally
              since 2024, and most of my work starts the same way: a real business, a real problem, and a need for
              software that works reliably for the people who use it every day.
            </p>
            <p>
              I like owning products end to end: shaping the idea, designing the data model, building the API and the
              web and mobile clients, then getting it deployed and in front of users. The backend is where I spend most
              of my attention: clear API contracts, authorisation enforced on the server, payments that reconcile, and
              systems that stay easy to change.
            </p>
            <p>
              Lately I&apos;ve been focused on applied AI. For Kantin Kwari Digital Market I built visual search with
              image embeddings and MongoDB Atlas Vector Search, so buyers can find fabric from a photo. I&apos;m
              interested in AI that solves a concrete problem rather than AI for its own sake.
            </p>
            <p>
              I&apos;ve worked in startups, product teams and client engagements, and I now co-lead an engineering
              practice. What drives me is building technology that is genuinely useful to communities and businesses
              across Africa, to a standard that holds up anywhere.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-16">
          <div className="rounded-xl border border-border bg-surface/60">
            <p className="border-b border-border px-5 py-3 font-mono text-xs text-fg-subtle">At a glance</p>
            <dl className="divide-y divide-border">
              {facts.map((f) => (
                <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="text-[13px] text-fg-subtle">{f.label}</dt>
                  <dd className="text-[14px] text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
