import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Abstract, illustrative compositions for each project's core idea.
 * They are intentionally not product screenshots.
 */

const accentVar: Record<Project["accent"], string> = {
  indigo: "var(--accent)",
  emerald: "var(--success)",
  amber: "var(--amber)",
};

function Fabric({ hue, pattern, className }: { hue: number; pattern: 0 | 1 | 2 | 3; className?: string }) {
  const c1 = `hsl(${hue} 55% 46%)`;
  const c2 = `hsl(${(hue + 35) % 360} 60% 62%)`;
  const backgrounds = [
    `repeating-linear-gradient(45deg, ${c1} 0 6px, ${c2} 6px 12px)`,
    `radial-gradient(circle at 50% 50%, ${c2} 22%, transparent 24%) 0 0/14px 14px, ${c1}`,
    `repeating-linear-gradient(90deg, ${c1} 0 4px, ${c2} 4px 7px, ${c1} 7px 14px)`,
    `conic-gradient(from 45deg, ${c1} 25%, ${c2} 0 50%, ${c1} 0 75%, ${c2} 0) 0 0/16px 16px`,
  ];
  return <div className={cn("rounded-[5px] ring-1 ring-black/10", className)} style={{ background: backgrounds[pattern] }} />;
}

function KwariCover() {
  const results = [
    { hue: 12, pattern: 0 as const, band: "Strong", w: "92%" },
    { hue: 18, pattern: 0 as const, band: "Strong", w: "86%" },
    { hue: 4, pattern: 2 as const, band: "Close", w: "68%" },
    { hue: 200, pattern: 3 as const, band: "Similar", w: "44%" },
  ];
  return (
    <div className="flex h-full items-center justify-center gap-5 p-6 sm:gap-8">
      <div className="flex flex-col items-center gap-2">
        <div className="relative rounded-lg border border-border-strong bg-surface p-1.5 shadow-sm">
          <Fabric hue={14} pattern={0} className="size-20 sm:size-24" />
          <span className="absolute -top-2 -left-2 rounded-sm bg-success px-1.5 font-mono text-[9.5px] leading-4 text-bg">
            photo
          </span>
        </div>
        <span className="font-mono text-[10px] text-fg-subtle">query</span>
      </div>
      <svg width="40" height="12" viewBox="0 0 40 12" className="shrink-0 text-fg-subtle" aria-hidden>
        <path d="M0 6h36m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeDasharray="3 3" className="animate-flow" />
      </svg>
      <ul className="w-full max-w-[220px] space-y-2">
        {results.map((r, i) => (
          <li key={i} className="flex items-center gap-2.5 rounded-md border border-border bg-surface/80 p-1.5">
            <Fabric hue={r.hue} pattern={r.pattern} className="size-7 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="h-1 rounded-full bg-surface-2">
                <div className="h-1 rounded-full bg-success/80" style={{ width: r.w }} />
              </div>
              <p className="mt-1 font-mono text-[9.5px] text-fg-subtle">{r.band} match</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RiderrCover() {
  const stages = ["Requested", "Matched", "Picked up", "Delivered"];
  return (
    <div className="flex h-full flex-col justify-center gap-6 p-6 sm:p-8">
      <svg viewBox="0 0 300 70" className="w-full" aria-hidden>
        <path
          d="M15 50 C 70 50, 70 15, 110 15 S 170 55, 200 45 S 260 15, 285 20"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />
        <path
          d="M15 50 C 70 50, 70 15, 110 15 S 170 55, 200 45 S 260 15, 285 20"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeDasharray="4 8"
          className="animate-flow"
        />
        <circle cx="15" cy="50" r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="285" cy="20" r="5" fill="var(--accent)" />
        <circle cx="285" cy="20" r="10" fill="none" stroke="var(--accent)" strokeOpacity="0.3" />
      </svg>
      <ol className="grid grid-cols-4 gap-2">
        {stages.map((s, i) => (
          <li key={s} className="flex flex-col gap-1.5">
            <span className={cn("h-1 rounded-full", i < 3 ? "bg-accent" : "bg-surface-2")} />
            <span className="font-mono text-[9.5px] text-fg-subtle sm:text-[10px]">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TravelOpsCover() {
  const visa = ["Documents", "Submitted", "Approved"];
  return (
    <div className="flex h-full items-center justify-center p-6 sm:p-8">
      <div className="w-full max-w-[320px] rounded-lg border border-border-strong bg-surface p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-medium text-fg">Umrah package</p>
            <p className="font-mono text-[10px] text-fg-subtle">Family booking · group</p>
          </div>
          <span className="rounded-sm border border-amber/40 px-1.5 font-mono text-[9.5px] leading-4 text-amber">ledger</span>
        </div>
        <div className="mt-4">
          <div className="flex justify-between font-mono text-[9.5px] text-fg-subtle">
            <span>Payments recorded</span>
            <span>Balance</span>
          </div>
          <div className="mt-1.5 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            <span className="w-[38%] bg-amber" />
            <span className="w-[22%] bg-amber/70" />
            <span className="w-[15%] bg-amber/45" />
            <span className="flex-1 bg-surface-2" />
          </div>
        </div>
        <ol className="mt-4 flex items-center gap-1.5">
          {visa.map((v, i) => (
            <li key={v} className="flex flex-1 items-center gap-1.5">
              <span
                className={cn(
                  "size-2 shrink-0 rounded-full",
                  i < 2 ? "bg-amber" : "border border-border-strong bg-transparent",
                )}
              />
              <span className="font-mono text-[9.5px] text-fg-subtle">{v}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const covers: Record<string, () => React.JSX.Element> = {
  "kantin-kwari-digital-market": KwariCover,
  riderr: RiderrCover,
  travelops: TravelOpsCover,
};

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const Cover = covers[project.slug];
  return (
    <div
      className={cn("bg-grid relative overflow-hidden", className)}
      style={{
        backgroundColor: "var(--surface-2)",
      }}
      aria-hidden
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(60% 60% at 50% 0%, color-mix(in oklab, ${accentVar[project.accent]} 14%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative h-full">{Cover ? <Cover /> : null}</div>
    </div>
  );
}

export function accentColor(accent: Project["accent"]) {
  return accentVar[accent];
}
