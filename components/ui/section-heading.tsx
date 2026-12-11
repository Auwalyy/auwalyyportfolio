import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, index, title, description, className, id }: Props) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="flex items-center gap-3 font-mono text-xs tracking-wider text-accent uppercase">
        {index && <span className="text-fg-subtle">{index}</span>}
        <span className="h-px w-6 bg-accent/50" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold text-fg sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
