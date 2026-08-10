import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  flow: string[];
  highlightFrom?: number;
}

export function ArchitectureDiagram({ flow, highlightFrom }: ArchitectureDiagramProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-stretch">
      {flow.map((step, index) => {
        const highlighted = highlightFrom !== undefined && index >= highlightFrom;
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
