import { cn } from "@/lib/utils";

type Node = { title: string; detail: string; highlight?: boolean };

const clients: Node[] = [
  { title: "Mobile", detail: "Expo · RN" },
  { title: "Web", detail: "Next.js" },
  { title: "Admin", detail: "Role-scoped" },
];

const services: Node[] = [
  { title: "Realtime", detail: "Socket.IO" },
  { title: "Payments", detail: "Signed webhooks" },
  { title: "Visual search", detail: "Embeddings", highlight: true },
];

function NodeBox({ node }: { node: Node }) {
  return (
    <div
      className={cn(
        "relative rounded-md border bg-surface px-3 py-2.5",
        node.highlight ? "border-accent/45 shadow-[0_0_0_3px_var(--accent-soft)]" : "border-border-strong/70",
      )}
    >
      <p className="text-[12.5px] font-medium text-fg">{node.title}</p>
      <p className="mt-0.5 font-mono text-[10.5px] text-fg-subtle">{node.detail}</p>
      {node.highlight && (
        <span className="absolute -top-2 right-2 rounded-sm bg-accent px-1.5 font-mono text-[9.5px] leading-4 text-accent-fg">
          AI
        </span>
      )}
    </div>
  );
}

/** Animated vertical connectors between rows, at the centre of each of three columns. */
function Connectors({ delayOffset = 0 }: { delayOffset?: number }) {
  const positions = ["16.666%", "50%", "83.333%"];
  return (
    <div className="relative h-7" aria-hidden>
      {positions.map((left, i) => (
        <span key={left} className="absolute inset-y-0 w-px" style={{ left }}>
          <span className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--border-strong)_0_3px,transparent_3px_6px)]" />
          <span
            className="arch-packet absolute -left-[2px] size-[5px] rounded-full bg-accent"
            style={{ animationDelay: `${(i * 0.7 + delayOffset).toFixed(2)}s` }}
          />
        </span>
      ))}
    </div>
  );
}

const code = [
  [{ t: "// search/visual.service.ts", c: "text-fg-subtle" }],
  [
    { t: "const ", c: "text-accent" },
    { t: "vector", c: "text-fg" },
    { t: " = ", c: "text-fg-subtle" },
    { t: "await ", c: "text-accent" },
    { t: "embeddings.", c: "text-fg" },
    { t: "embed", c: "text-success" },
    { t: "(photo);", c: "text-fg" },
  ],
  [
    { t: "return ", c: "text-accent" },
    { t: "Product.", c: "text-fg" },
    { t: "aggregate", c: "text-success" },
    { t: "([{ ", c: "text-fg" },
    { t: "$vectorSearch", c: "text-amber" },
    { t: ": {", c: "text-fg" },
  ],
  [{ t: "  path: ", c: "text-fg-muted" }, { t: '"embedding"', c: "text-amber" }, { t: ", queryVector: vector,", c: "text-fg-muted" }],
  [{ t: "  numCandidates: ", c: "text-fg-muted" }, { t: "200", c: "text-accent" }, { t: ", limit: ", c: "text-fg-muted" }, { t: "24", c: "text-accent" }],
  [{ t: "}}]);", c: "text-fg" }],
];

export function ArchitectureVisual() {
  return (
    <figure className="relative">
      <div
        className="pointer-events-none absolute -inset-10 -z-10 opacity-80 blur-2xl"
        style={{ background: "radial-gradient(50% 50% at 50% 40%, var(--glow), transparent 70%)" }}
        aria-hidden
      />
      <div className="hairline overflow-hidden rounded-xl border border-border-strong/80 bg-bg-elevated/90 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.5)] backdrop-blur">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-fg-subtle">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-success" aria-hidden />
            system / kantin-kwari
          </div>
          <span className="font-mono text-[10.5px] text-fg-subtle">architecture</span>
        </div>

        <div className="bg-grid relative px-4 pt-5 pb-4 sm:px-5" role="img" aria-label="Architecture diagram: mobile, web and admin clients call an Express API, which uses realtime, payments and visual search services backed by MongoDB Atlas with vector search.">
          <p className="mb-2 font-mono text-[10px] tracking-wider text-fg-subtle uppercase">Clients</p>
          <div className="grid grid-cols-3 gap-3">
            {clients.map((n) => (
              <NodeBox key={n.title} node={n} />
            ))}
          </div>
          <Connectors />
          <div className="flex items-center justify-between rounded-md border border-border-strong/70 bg-surface px-3 py-2.5">
            <div>
              <p className="text-[12.5px] font-medium text-fg">API · Express 5</p>
              <p className="mt-0.5 font-mono text-[10.5px] text-fg-subtle">Zod validation · JWT rotation · RBAC</p>
            </div>
            <span className="hidden rounded-sm border border-border px-1.5 font-mono text-[10px] leading-5 text-fg-muted sm:inline">
              OpenAPI
            </span>
          </div>
          <Connectors delayOffset={0.35} />
          <div className="grid grid-cols-3 gap-3">
            {services.map((n) => (
              <NodeBox key={n.title} node={n} />
            ))}
          </div>
          <Connectors delayOffset={0.7} />
          <div className="flex items-center justify-between rounded-md border border-border-strong/70 bg-surface px-3 py-2.5">
            <div>
              <p className="text-[12.5px] font-medium text-fg">MongoDB Atlas</p>
              <p className="mt-0.5 font-mono text-[10.5px] text-fg-subtle">$vectorSearch · transactions · audit log</p>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-success">
              <span className="size-1.5 rounded-full bg-success" aria-hidden />
              66 tests passing
            </span>
          </div>
        </div>

        <pre className="overflow-x-auto border-t border-border bg-surface-2/50 px-4 py-3.5 font-mono text-[11px] leading-[1.7] sm:px-5" aria-label="Code excerpt: visual search with MongoDB Atlas vector search">
          <code>
            {code.map((line, i) => (
              <span key={i} className="block whitespace-pre">
                {line.map((tok, j) => (
                  <span key={j} className={tok.c}>
                    {tok.t}
                  </span>
                ))}
                {i === code.length - 1 && <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-accent/80" aria-hidden />}
              </span>
            ))}
          </code>
        </pre>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[11px] text-fg-subtle">
        Simplified view of the Kantin Kwari Digital Market architecture
      </figcaption>
    </figure>
  );
}
