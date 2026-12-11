import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "./contact-form";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "GitHub", value: `github.com/${site.githubHandle}`, href: site.github, icon: GithubIcon },
  { label: "LinkedIn", value: "Auwalu Muhammad Izziddin", href: site.linkedin, icon: LinkedinIcon },
] as const;

export function Contact() {
  return (
    <Section id="contact" aria-labelledby="contact-title" className="border-t border-border">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[500px]"
        style={{ background: "radial-gradient(50% 60% at 50% 100%, var(--glow), transparent 70%)" }}
        aria-hidden
      />
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            index="07"
            eyebrow="Contact"
            title="Have an interesting problem to solve?"
            description="I'm always interested in collaborating with ambitious teams, building useful products and exploring opportunities in software engineering and applied AI."
          />
          <Reveal delay={0.05}>
            <ul className="mt-10 space-y-2">
              {channels.map(({ label, value, href, icon: Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-lg border border-transparent px-3 py-3 -mx-3 transition-colors hover:border-border hover:bg-surface/60"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-fg-muted group-hover:text-fg">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] text-fg-subtle">{label}</span>
                        <span className="block truncate text-[15px] text-fg">{value}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden />
                    </a>
                  </li>
                );
              })}
              <li className="flex items-center gap-4 px-0 py-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-fg-muted">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[12px] text-fg-subtle">Location</span>
                  <span className="block text-[15px] text-fg">{site.location} · {site.availability.toLowerCase()}</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
