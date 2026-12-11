"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: the choice lasts for this page view */
    }
  }

  // Both icons are rendered and swapped with CSS, so server and client markup always match.
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg",
        className,
      )}
      aria-label="Toggle colour theme"
      title="Toggle theme"
    >
      <Sun className="hidden size-[18px] dark:block" strokeWidth={1.75} aria-hidden />
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.75} aria-hidden />
    </button>
  );
}
