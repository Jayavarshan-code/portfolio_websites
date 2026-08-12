import type { BackendLayer } from "@/types/project";

function LayerBadge({ label, tone }: { label: string; tone: "current" | "extensible" }) {
  return (
    <span
      className={
        tone === "current"
          ? "rounded-full bg-secondary px-2.5 py-1 text-xs text-foreground"
          : "rounded-full border border-dashed border-border px-2.5 py-1 text-xs text-muted-foreground"
      }
    >
      {label}
    </span>
  );
}

export function BackendLayers({
  layers,
  implementedLabel = "Implemented today",
  extensionLabel = "Extension point",
}: {
  layers: BackendLayer[];
  implementedLabel?: string;
  extensionLabel?: string;
}) {
  return (
    <div className="space-y-3">
      {layers.map((layer, index) => (
        <div key={layer.name} className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-sm font-medium text-foreground">{layer.name}</h3>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {layer.current.map((item) => (
              <LayerBadge key={item} label={item} tone="current" />
            ))}
            {layer.extensible?.map((item) => (
              <LayerBadge key={item} label={item} tone="extensible" />
            ))}
          </div>
          {layer.note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{layer.note}</p>}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-secondary ring-1 ring-border" aria-hidden="true" />
          {implementedLabel}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full border border-dashed border-border" aria-hidden="true" />
          {extensionLabel}
        </span>
      </div>
    </div>
  );
}
