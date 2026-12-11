import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" className="fill-fg" />
      <path d="M9 22.5 15.2 9.5h1.6L23 22.5" fill="none" strokeWidth="2.4" strokeLinejoin="round" className="stroke-bg" />
      <path d="M12 17.5h8" strokeWidth="2.4" className="stroke-accent" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/#top"
      className={cn("group inline-flex items-center gap-2.5 rounded-md text-[15px] font-semibold tracking-tight", className)}
      aria-label="Auwalu.dev — back to top"
    >
      <LogoMark />
      <span>
        Auwalu<span className="text-fg-subtle transition-colors group-hover:text-accent">.dev</span>
      </span>
    </Link>
  );
}
