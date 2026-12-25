import type { CaseStudy } from "@/data/projects";

export function ArchitectureDiagram({ nodes }: { nodes: CaseStudy["architecture"] }) {
  return (
    <div role="img" aria-label={`Architecture: ${nodes.map((n) => n.label).join(" to ")}`}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, i) => (
          <div key={node.label} className="arch-node">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xs text-[var(--muted)]">component</span>
            </div>
            <p className="mt-2 display text-lg font-semibold">{node.label}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{node.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[var(--muted)]">
        Flow: {nodes.map((n) => n.label).join(" → ")}
      </p>
    </div>
  );
}
