import Link from "next/link";
import { Mail } from "lucide-react";
import { navItems, site } from "@/data/site";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border print:hidden">
      <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 text-[15px] font-semibold">
            <LogoMark />
            {site.brand}
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
            {site.name}. {site.role} in {site.location}, building practical software for real users.
          </p>
          <div className="mt-6 flex gap-1">
            {[
              { label: "GitHub", href: site.github, Icon: GithubIcon },
              { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-md text-fg-muted hover:bg-surface-2 hover:text-fg"
              >
                <Icon className="size-4" />
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="inline-flex size-9 items-center justify-center rounded-md text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              <Mail className="size-4" aria-hidden />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-xs text-fg-subtle">Navigate</p>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="text-sm text-fg-muted hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs text-fg-subtle">Case studies</p>
          <ul className="mt-4 space-y-2.5">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="text-sm text-fg-muted hover:text-fg">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} download className="text-sm text-fg-muted hover:text-fg">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-border py-6 text-[13px] text-fg-subtle sm:flex-row sm:justify-between">
        <p>© {year} {site.name}</p>
        <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
      </Container>
    </footer>
  );
}
