import type { CaseStudy } from "@/data/projects";

export function ArchitectureDiagram({ nodes }: { nodes: CaseStudy["architecture"] }) {
  return (
    <div>
      <div>
        {nodes.map((node, i) => (
          <div key={node.label} className="arch-step">
            <span className="meta">{String(i + 1).padStart(2, "0")}</span>
            <p className="font-semibold">{node.label}</p>
            <p className="arch-step-detail text-sm text-[var(--muted)]">{node.detail}</p>
          </div>
        ))}
      </div>
      <p className="meta mt-3">Flow: {nodes.map((n) => n.label).join(" → ")}</p>
    </div>
  );
}
