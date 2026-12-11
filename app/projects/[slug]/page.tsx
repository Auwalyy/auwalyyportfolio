import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { hostname } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import { FadeIn } from "@/components/animations/fade-in";
import { Reveal } from "@/components/animations/reveal";
import { ProjectCover, accentColor } from "@/components/projects/project-cover";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} — ${project.category}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

const toc = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "role", label: "My role" },
  { id: "architecture", label: "Architecture" },
  { id: "stack", label: "Technology" },
  { id: "decisions", label: "Key decisions" },
  { id: "challenges", label: "Challenges" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-border pt-10">
      <Reveal>
        <h2 id={`${id}-title`} className="text-2xl font-semibold text-fg">
          {title}
        </h2>
        <div className="mt-5">{children}</div>
      </Reveal>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length]!;
  const accent = accentColor(project.accent);

  return (
    <article className="relative pt-28 pb-24 sm:pt-36">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
        style={{ background: `radial-gradient(55% 60% at 50% 0%, color-mix(in oklab, ${accent} 12%, transparent), transparent 70%)` }}
        aria-hidden
      />
      <Container>
        <FadeIn>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-fg-subtle">
              <li>
                <Link href="/projects" className="inline-flex items-center gap-1.5 hover:text-fg">
                  <ArrowLeft className="size-3.5" aria-hidden />
                  Projects
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg-muted">
                {project.name}
              </li>
            </ol>
          </nav>
        </FadeIn>

        <header className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <FadeIn delay={0.05}>
            <p className="font-mono text-xs tracking-wider uppercase" style={{ color: accent }}>
              {project.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{project.name}</h1>
            <p className="mt-4 text-xl leading-snug text-fg">{project.tagline}</p>
            <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-[17px]">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <ButtonLink key={l.href} href={l.href} variant={l.kind === "live" ? "primary" : "secondary"}>
                  {l.kind === "github" ? <GithubIcon className="size-4" /> : null}
                  {l.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </ButtonLink>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface/60 text-sm">
              <div className="px-5 py-4">
                <dt className="text-fg-subtle">Role</dt>
                <dd className="mt-1 text-fg">{project.role.title}</dd>
              </div>
              <div className="px-5 py-4">
                <dt className="text-fg-subtle">Status</dt>
                <dd className="mt-1 flex items-center gap-2 text-fg">
                  <span className="size-1.5 rounded-full bg-success" aria-hidden />
                  {project.status}
                </dd>
              </div>
              {project.links.map((l) => (
                <div key={l.href} className="px-5 py-4">
                  <dt className="text-fg-subtle">{l.kind === "github" ? "Repository" : "Website"}</dt>
                  <dd className="mt-1">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-fg underline-offset-4 hover:underline">
                      {l.kind === "github" ? l.href.replace("https://github.com/", "") : hostname(l.href)}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </header>

        {project.facts.length > 0 && (
          <FadeIn delay={0.15}>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
              {project.facts.map((f) => (
                <div key={f.label} className="bg-bg px-5 py-5">
                  <dt className="text-[12.5px] text-fg-subtle">{f.label}</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        )}

        <FadeIn delay={0.2}>
          <ProjectCover project={project} className="mt-8 h-72 rounded-xl border border-border sm:h-96" />
        </FadeIn>

        <div className="mt-16 grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Case study sections" className="sticky top-28">
              <p className="font-mono text-xs text-fg-subtle">On this page</p>
              <ul className="mt-4 space-y-1 border-l border-border">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-fg-muted hover:border-fg hover:text-fg">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-14">
            <Block id="problem" title="The problem">
              <div className="space-y-4 text-[16px] leading-[1.75] text-fg-muted">
                {project.problem.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>

            <Block id="solution" title="The solution">
              <div className="space-y-4 text-[16px] leading-[1.75] text-fg-muted">
                {project.solution.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>

            <Block id="role" title="My role">
              <p className="text-[16px] font-medium text-fg">{project.role.title}</p>
              <ul className="mt-4 space-y-2.5">
                {project.role.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-fg-muted">
                    <span className="mt-[11px] h-px w-3 shrink-0" style={{ background: accent }} aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="architecture" title="Architecture">
              <p className="text-[16px] leading-[1.75] text-fg-muted">{project.architecture.overview}</p>
              <ol className="mt-8" aria-label="System layers">
                {project.architecture.layers.map((layer, i) => (
                  <li key={layer.name}>
                    {i > 0 && (
                      <div className="flex h-6 justify-center" aria-hidden>
                        <span className="w-px bg-[repeating-linear-gradient(to_bottom,var(--border-strong)_0_3px,transparent_3px_6px)]" />
                      </div>
                    )}
                    <div className="rounded-lg border border-border bg-surface/60 p-5">
                      <p className="font-mono text-[12px] text-fg">{layer.name}</p>
                      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        {layer.items.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[14px] leading-relaxed text-fg-muted">
                            <span className="mt-[9px] size-1 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="stack" title="Technology stack">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s}>
                    <Badge className="px-2.5 py-1 text-[12.5px] text-fg/85">{s}</Badge>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="decisions" title="Key engineering decisions">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.decisions.map((d, i) => (
                  <div key={d.title} className="rounded-lg border border-border bg-surface/60 p-5">
                    <span className="font-mono text-[11px]" style={{ color: accent }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-[16px] font-semibold text-fg">{d.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">{d.detail}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="challenges" title="Challenges">
              <dl className="space-y-6">
                {project.challenges.map((c) => (
                  <div key={c.title} className="border-l-2 pl-5" style={{ borderColor: accent }}>
                    <dt className="text-[16px] font-semibold text-fg">{c.title}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-fg-muted">{c.detail}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            {project.note && (
              <Reveal>
                <aside className="flex gap-3 rounded-lg border border-border bg-surface-2/60 p-5 text-[14px] leading-relaxed text-fg-muted">
                  <Info className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />
                  <p>
                    <span className="font-medium text-fg">Current status. </span>
                    {project.note}
                  </p>
                </aside>
              </Reveal>
            )}
          </div>
        </div>

        <nav aria-label="Next case study" className="mt-24 border-t border-border pt-10">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col gap-2 rounded-xl border border-border bg-surface/40 p-6 transition-colors hover:border-border-strong hover:bg-surface/80 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="block font-mono text-xs text-fg-subtle">Next case study</span>
              <span className="mt-2 block text-2xl font-semibold text-fg">{next.name}</span>
              <span className="mt-1 block text-[15px] text-fg-muted">{next.tagline}</span>
            </span>
            <ArrowRight className="size-6 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" aria-hidden />
          </Link>
        </nav>
      </Container>
    </article>
  );
}
