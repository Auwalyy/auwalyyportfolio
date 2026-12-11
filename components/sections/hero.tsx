import { ArrowRight, Briefcase, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { FadeIn } from "@/components/animations/fade-in";
import { ArchitectureVisual } from "./architecture-visual";

const socials = [
  { label: "GitHub", href: site.github, icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
] as const;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="ambient pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]" aria-hidden />

      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 py-1 pr-3 pl-2 text-[12.5px] text-fg-muted">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {site.availability}
            </p>
          </FadeIn>

          <FadeIn delay={0.06}>
            <h1
              id="hero-title"
              className="text-gradient mt-6 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-6xl"
            >
              {site.headline}
            </h1>
          </FadeIn>

          <FadeIn delay={0.12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{site.intro}</p>
          </FadeIn>

          <FadeIn delay={0.18}>
            <dl className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-fg-muted">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Role</dt>
                <Briefcase className="size-4 text-fg-subtle" aria-hidden />
                <dd>{site.role}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="sr-only">Location</dt>
                <MapPin className="size-4 text-fg-subtle" aria-hidden />
                <dd>{site.location}</dd>
              </div>
            </dl>
          </FadeIn>

          <FadeIn delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/#projects" className="group">
              Explore my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <ButtonLink href={site.resume} download variant="secondary">
              <Download className="size-4" aria-hidden />
              Download my resume
            </ButtonLink>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ul className="mt-10 flex items-center gap-1" aria-label="Find me online">
              {socials.map(({ label, href, icon: Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex h-9 items-center gap-2 rounded-md px-2.5 text-[13px] text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
                    >
                      <Icon className="size-4" aria-hidden />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} y={16} className="mx-auto w-full min-w-0 max-w-[520px] lg:max-w-none">
          <ArchitectureVisual />
        </FadeIn>
      </Container>
    </section>
  );
}
