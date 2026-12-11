import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type Props = ComponentPropsWithoutRef<"section"> & { containerClassName?: string };

export function Section({ className, containerClassName, children, ...props }: Props) {
  return (
    <section className={cn("relative py-24 sm:py-32", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
