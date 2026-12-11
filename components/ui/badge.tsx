import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[5px] border border-border bg-surface-2/70 px-2 py-0.5 font-mono text-[11.5px] leading-5 text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
