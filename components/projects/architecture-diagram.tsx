import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  flow: string[];
  /** Highlight every step from this index to the end (legacy shorthand for `highlightRange={[highlightFrom, flow.length - 1]}`). */
  highlightFrom?: number;
  /** Inclusive [start, end] index range to highlight as the AI portion — use when AI sits in the middle of the flow, not just at the end. */
  highlightRange?: [number, number];
}

export function ArchitectureDiagram({ flow, highlightFrom, highlightRange }: ArchitectureDiagramProps) {
  const [rangeStart, rangeEnd] = highlightRange ?? [highlightFrom, flow.length - 1];

  return (
    <div className="mx-auto flex max-w-md flex-col items-stretch">
      {flow.map((step, index) => {
        const highlighted = rangeStart !== undefined && index >= rangeStart && index <= rangeEnd;
        return (
          <div key={step} className="flex flex-col items-center">
            <div
              className={cn(
                "w-full rounded-lg border px-4 py-3 text-center text-sm font-medium text-foreground",
                highlighted ? "border-chart-2/40 bg-chart-2/10" : "border-brand/30 bg-brand/10"
              )}
            >
              {step}
            </div>
            {index < flow.length - 1 && (
              <ArrowDown className="my-2 size-4 text-muted-foreground/60" strokeWidth={1.5} />
            )}
          </div>
        );
      })}
    </div>
  );
}
