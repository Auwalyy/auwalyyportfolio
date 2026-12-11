import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80dvh] items-center pt-24 pb-16">
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Container className="max-w-2xl text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">This route doesn&apos;t resolve.</h1>
        <p className="mt-5 text-lg text-fg-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Everything worth seeing is one click away.
        </p>
        <pre className="mx-auto mt-8 w-fit rounded-md border border-border bg-surface-2/60 px-4 py-2.5 text-left font-mono text-[12.5px] text-fg-muted">
          <span className="text-fg-subtle">GET</span> <span className="text-fg">this-page</span>{" "}
          <span className="text-amber">→ 404 Not Found</span>
        </pre>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft className="size-4" aria-hidden />
            Back to home
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            View projects
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
