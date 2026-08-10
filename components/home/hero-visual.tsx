import { ArrowRight, CircleCheckBig, Database, Network, Workflow } from "lucide-react";

const nodes = [
  {
    icon: Database,
    label: "Data",
    detail: "Fragmented sources, connected",
  },
  {
    icon: Network,
    label: "Intelligence",
    detail: "Patterns, signals, context",
  },
  {
    icon: Workflow,
    label: "Automation",
    detail: "Orchestrated workflows",
  },
  {
    icon: CircleCheckBig,
    label: "Action",
    detail: "Decisions teams can trust",
  },
];

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto mt-16 w-full max-w-4xl rounded-2xl border border-border bg-card/40 p-5 sm:p-8"
      aria-hidden="true"
    >
      <div className="mb-6 flex items-center justify-between text-[0.65rem] font-medium tracking-widest text-muted-foreground uppercase">
        <span>System flow</span>
        <span className="hidden sm:inline">Data → Intelligence → Automation → Action</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
        {nodes.map((node, index) => (
          <div
            key={node.label}
            className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:gap-0"
          >
            <div className="flex flex-1 flex-col items-start gap-2 rounded-xl border border-border bg-background/60 p-4 transition-colors sm:items-center sm:text-center">
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-brand">
                <node.icon className="size-4" strokeWidth={1.75} />
              </span>
              <div className="sm:flex sm:flex-col sm:items-center">
                <p className="text-sm font-medium text-foreground">{node.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{node.detail}</p>
              </div>
            </div>

            {index < nodes.length - 1 && (
              <div className="flex w-6 flex-none items-center justify-center py-1 sm:w-10 sm:py-0">
                <ArrowRight className="hidden size-4 text-muted-foreground/50 sm:block" strokeWidth={1.5} />
                <ArrowRight
                  className="size-4 rotate-90 text-muted-foreground/50 sm:hidden"
                  strokeWidth={1.5}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
